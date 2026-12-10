import Mailgen from "mailgen"
import nodemailer from "nodemailer";


const mailGenerator = new Mailgen({
    theme: "default",
    product: {
        name: "Task Manager",
        link: "https://taskmanager.com"
    }
})

const transporter = nodemailer.createTransport({
    host: process.env.MAILTRAP_SMTP_HOST,
    port: Number(process.env.MAILTRAP_SMTP_PORT),
    secure: Number(process.env.MAILTRAP_SMTP_PORT) === 465,
    auth: {
        user: process.env.MAILTRAP_SMTP_USERNAME,
        pass: process.env.MAILTRAP_SMTP_PASSWORD
    }
});


const sendMail = async (options) => {

    const emailHTML = mailGenerator.generate(options.mailgenContent);

    const emailText = mailGenerator.generatePlaintext(options.mailgenContent);

    const mail = {
        from: "mail.taskmanager@example.com",
        to: options.email,
        subject: options.subject,
        text: emailText,
        html: emailHTML
    }

    try {
        await transporter.sendMail(mail)
    }
    catch (error) {
        console.error("Email sending failed:", error);
        throw error;
    }

}

const emailVerificationMailgenContent = (username, verificationUrl) => {
    return {
        body: {
            name: username,
            intro: `Welcome ${username}! We\'re very excited to have you on board`,
            action: {
                instructions: 'To verify your email, please click here:',
                button: {
                    color: '#22BC66', // Optional action button color
                    text: 'Verify you email',
                    link: verificationUrl
                }
            },
            outro: 'Need help, or have questions? Just reply to this email, we\'d love to help.'
        }
    }
}

const forgeotPasswordMailgenContent = (username, PasswordResetUrl) => {
    return {
        body: {
            name: username,
            intro: `We got your request to reset the password for your account`,
            action: {
                instructions: 'To reset password please click here',
                button: {
                    color: '#e33213', // Optional action button color
                    text: 'Reset Password',
                    link: PasswordResetUrl
                }
            },
            outro: 'Need help, or have questions? Just reply to this email, we\'d love to help.'
        }
    }
}

export default { emailVerificationMailgenContent, forgeotPasswordMailgenContent , sendMail}; 