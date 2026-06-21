const DemoRequest = require("../model/demoRequestModel");
const nodemailer = require("nodemailer");

const sendEmail = async (options) => {
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || "sandbox.smtp.mailtrap.io",
    port: process.env.SMTP_PORT || 2525,
    auth: {
      user: process.env.SMTP_USER || "test_user",
      pass: process.env.SMTP_PASS || "test_pass",
    },
  });

  const mailOptions = {
    from: process.env.SMTP_FROM_EMAIL || "noreply@campusconnect.edu",
    to: options.email,
    subject: options.subject,
    text: options.message,
  };

  await transporter.sendMail(mailOptions);
};

exports.submitDemoRequest = async (req, res) => {
  try {
    const { name, email, institution, purpose } = req.body;
    if (!name || !email || !institution || !purpose) {
      return res.status(400).json({ success: false, message: "All fields are required" });
    }

    const demoReq = await DemoRequest.create({ name, email, institution, purpose });

    try {
      // Send confirmation to the requester
      await sendEmail({
        email: email,
        subject: "Demo Request Received - CampusConnect",
        message: `Hi ${name},\n\nWe have received your demo request for CampusConnect.\n\nInstitution: ${institution}\nPurpose: ${purpose}\n\nOur team will contact you shortly to schedule the demo.\n\nBest regards,\nCampusConnect Admin Team`
      });

      // Send notification to the admin
      await sendEmail({
        email: process.env.ADMIN_EMAIL || "contactme@bikashumarsarraf.com.np",
        subject: "New Demo Request Submitted",
        message: `A new demo request has been submitted by ${name} (${email}) from ${institution}.\n\nPurpose:\n${purpose}\n\nPlease check the Admin Dashboard to manage this request.`
      });
    } catch (emailError) {
      console.error("Email sending failed:", emailError);
    }

    res.status(201).json({ success: true, message: "Demo request submitted successfully", demoReq });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
};

exports.getAllDemoRequests = async (req, res) => {
  try {
    const requests = await DemoRequest.findAll({ order: [['createdAt', 'DESC']] });
    res.status(200).json({ success: true, requests });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
};

exports.updateDemoStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const demoReq = await DemoRequest.findByPk(id);
    if (!demoReq) {
      return res.status(404).json({ success: false, message: "Demo request not found" });
    }
    demoReq.status = status;
    await demoReq.save();

    // Send status update email to the requester
    try {
      await sendEmail({
        email: demoReq.email,
        subject: `Update on your CampusConnect Demo Request`,
        message: `Hi ${demoReq.name},\n\nThe status of your demo request has been updated to: ${status}.\n\nIf you have any questions, feel free to reply to this email.\n\nBest regards,\nCampusConnect Admin Team`
      });
    } catch (emailError) {
      console.error("Email sending failed:", emailError);
    }

    res.status(200).json({ success: true, message: "Status updated", demoReq });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
};
