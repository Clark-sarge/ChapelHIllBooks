import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function registerRoutes(app: Express): Promise<Server> {
  app.post("/api/contact", async (req, res) => {
    try {
      const { name, email, phone, businessType, message } = req.body;

      if (!name || !email || !message) {
        return res.status(400).json({ error: "Name, email, and message are required" });
      }

      const emailContent = `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        ${phone ? `<p><strong>Phone:</strong> ${phone}</p>` : ''}
        ${businessType ? `<p><strong>Business Type:</strong> ${businessType}</p>` : ''}
        <p><strong>Message:</strong></p>
        <p>${message}</p>
      `;

      const { data, error } = await resend.emails.send({
        from: 'Chapel Hill Bookkeeping <info@chapelhillbooks.com>',
        to: 'info@chapelhillbooks.com',
        replyTo: email,
        subject: `New Contact Form Submission from ${name}`,
        html: emailContent,
      });

      if (error) {
        console.error("Resend error:", error);
        return res.status(500).json({ error: "Failed to send email" });
      }

      res.json({ success: true, messageId: data?.id });
    } catch (error) {
      console.error("Contact form error:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
