import nodemailer from "nodemailer";
import { date } from "zod";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.NODEMAILER_USER,
    pass: process.env.GOOGLE_APP_PASSWORD,
  }, 
});  

export const sendVerifyEmail = async (to:string,link:string) => {
  const info = await transporter.sendMail({
    from: "Taskice <noreply@taskice.com>",
    to: to,
    subject: "Werify Taskice account",
    text: "Hello world?",
    html: `<div style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: linear-gradient(135deg, #e3f2fd 0%, #bbdefb 100%); padding: 20px;">
    <div style="max-width: 500px; margin: 0 auto;">
        
        <!-- Header -->
        <div style="text-align: center; margin-bottom: 30px;">
            <h1 style="color: #1565c0; font-size: 24px; margin: 0; font-weight: 600;">
                ❄️ Taskice
            </h1>
        </div>

        <!-- Main Content -->
        <div style="background: white; border-radius: 12px; padding: 30px; text-align: center; box-shadow: 0 4px 20px rgba(21, 101, 192, 0.1); border: 1px solid #e3f2fd;">
            
            <!-- Icon -->
            <div style="margin-bottom: 20px;">
                <div style="width: 60px; height: 60px; margin: 0 auto; background: #e3f2fd; border-radius: 50%; display: flex; align-items: center; justify-content: center;">
                    <span style="font-size: 24px;margin: 0 auto;">✉️</span>
                </div>
            </div>

            <!-- Title -->
            <h2 style="color: #1565c0; font-size: 20px; margin: 0 0 15px 0; font-weight: 600;">
                Verify Your Email
            </h2>

            <!-- Message -->
            <p style="color: #424242; font-size: 14px; line-height: 1.5; margin: 0 0 25px 0;">
                Please click the button below to verify your email address and activate your Taskice account.
            </p>

            <!-- Verify Button -->
            <div style="margin: 25px 0;">
                <a href=${link} style="background: #1976d2; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: 500; font-size: 14px; display: inline-block;">
                    Verify Email Address
                </a>
            </div>

            <!-- Footer Note -->
            <p style="color: #757575; font-size: 12px; margin: 0; line-height: 1.4;">
                If you didn't create an account, you can safely ignore this email.
            </p>
        </div>

        <!-- Footer -->
        <div style="text-align: center; margin-top: 20px;">
            <p style="color: #757575; font-size: 12px; margin: 0;">
                © ${new Date().getFullYear()} Taskice
            </p>
        </div>
    </div>
</div>`,
  });

};

export const sendResetPassword = async (to:string,link:string) => {
const info = await transporter.sendMail({
  from: "Taskice <noreply@taskice.com>",
  to: to,
  subject: "Reset Your Taskice Password",
  text: `Click the link to reset your Taskice password: ${link}`,
  html: `<div style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: linear-gradient(135deg, #e3f2fd 0%, #bbdefb 100%); padding: 20px;">
    <div style="max-width: 500px; margin: 0 auto;">
        
        <!-- Header -->
        <div style="text-align: center; margin-bottom: 30px;">
            <h1 style="color: #1565c0; font-size: 28px; margin: 0; font-weight: 700; text-shadow: 0 2px 4px rgba(21, 101, 192, 0.1);">
                ❄️ Taskice
            </h1>
        </div>

        <!-- Main Content -->
        <div style="background: white; border-radius: 16px; padding: 40px; text-align: center; box-shadow: 0 8px 32px rgba(21, 101, 192, 0.12); border: 1px solid #e3f2fd;">
            
            <!-- Icon -->
            <div style="margin-bottom: 25px;">
                <div style="width: 80px; height: 80px; margin: 0 auto; background: linear-gradient(135deg, #1976d2, #1565c0); border-radius: 50%; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 16px rgba(25, 118, 210, 0.3);">
                    <span style="font-size: 32px; margin: 0 auto;">🔑</span>
                </div>
            </div>

            <!-- Title -->
            <h2 style="color: #1565c0; font-size: 24px; margin: 0 0 15px 0; font-weight: 600;">
                Reset Your Password
            </h2>

            <!-- Message -->
            <p style="color: #424242; font-size: 16px; line-height: 1.6; margin: 0 0 30px 0;">
                We received a request to reset your Taskice account password. Click the button below to create a new password.
            </p>

            <!-- Reset Button -->
            <div style="margin: 30px 0;">
                <a href="${link}" style="background: linear-gradient(135deg, #1976d2, #1565c0); color: white; padding: 16px 32px; text-decoration: none; border-radius: 50px; font-weight: 600; font-size: 16px; display: inline-block; box-shadow: 0 4px 16px rgba(25, 118, 210, 0.3); transition: all 0.3s ease;">
                    Reset Password
                </a>
            </div>

            <!-- Instructions -->
            <p style="color: #666; font-size: 14px; line-height: 1.5; margin: 0 0 20px 0; background: #f8f9fa; padding: 15px; border-radius: 8px; border-left: 4px solid #1976d2;">
                This link is valid for 5 minute. If you didn't request this password reset, please ignore this email.
            </p>

            <!-- Security Note -->
            <div style="margin-top: 25px; padding: 15px; background: #fff3e0; border-radius: 8px; border-left: 4px solid #ff9800;">
                <p style="color: #e65100; font-size: 13px; margin: 0; font-weight: 500;">
                    ⚠️ Security: This password reset link is secure. Don't share it with anyone!
                </p>
            </div>

            <!-- Footer Note -->
            <p style="color: #757575; font-size: 12px; margin: 20px 0 0 0; line-height: 1.4;">
                If you didn't request a password reset, you can safely ignore this email. Your password will remain unchanged.
            </p>
        </div>

        <!-- Support -->
        <div style="text-align: center; margin-top: 25px; padding: 15px; background: rgba(255, 255, 255, 0.7); border-radius: 8px;">
            <p style="color: #666; font-size: 12px; margin: 0;">
                Need help? <a href="mailto:support@taskice.com" style="color: #1976d2; text-decoration: none;">support@taskice.com</a>
            </p>
        </div>

        <!-- Footer -->
        <div style="text-align: center; margin-top: 20px;">
            <p style="color: #757575; font-size: 12px; margin: 0;">
                © ${new Date().getFullYear()} Taskice. All rights reserved.
            </p>
        </div>
    </div>
</div>`,
});
};
