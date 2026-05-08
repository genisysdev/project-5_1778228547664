const nodemailer = require('nodemailer');

// Placeholder for email transporter
// You would configure this with your actual email service (e.g., Gmail, SendGrid)
const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST || 'smtp.ethereal.email',
  port: process.env.EMAIL_PORT || 587,
  secure: false, // Use 'true' if port is 465 and secure is enabled
  auth: {
    user: process.env.EMAIL_USER || 'example@ethereal.email',
    pass: process.env.EMAIL_PASS || 'password_for_ethereal',
  },
});

const sendOrderConfirmation = async (recipientEmail, orderDetails) => {
  const mailOptions = {
    from: process.env.EMAIL_USER || '"E-commerce App" <no-reply@ecommerce.com>',
    to: recipientEmail,
    subject: `Order Confirmation #${orderDetails._id}`,
    html: `
      <h1>Thank you for your order!</h1>
      <p>Your order #${orderDetails._id} has been placed successfully.</p>
      <p>Total: $${orderDetails.totalPrice.toFixed(2)}</p>
      <p>We'll send another email when your order ships.</p>
      <h3>Order Details:</h3>
      <ul>
        ${orderDetails.orderItems.map(item => `<li>${item.name} (x${item.qty}) - $${item.price.toFixed(2)}</li>`).join('')}
      </ul>
      <p>Shipping to: ${orderDetails.shippingAddress.address}, ${orderDetails.shippingAddress.city}</p>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log(`Order confirmation email sent to ${recipientEmail}`);
  } catch (error) {
    console.error(`Error sending email to ${recipientEmail}:`, error);
  }
};

module.exports = {
  sendOrderConfirmation,
};
