import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const { name, email, phone, eventDate, eventType, message } = body;

    if (!name || !email || !phone || !eventDate || !eventType || !message) {
      return Response.json(
        { error: "All fields are required." },
        { status: 400 }
      );
    }

    console.log("Form data received:", body);
    console.log("Resend key exists:", !!process.env.RESEND_API_KEY);

    const result = await resend.emails.send({
      from: "Abby's Events <onboarding@resend.dev>",
      to: "aabha03agrawal@gmail.com",
      replyTo: email,
      subject: `New Event Enquiry Received for ${eventDate} - ${eventType}`,
      html: `
        <h2>Below is the Event Details:</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Event Date:</strong> ${eventDate}</p>
        <p><strong>Event Type:</strong> ${eventType}</p>
        <p><strong>Message:</strong> ${message}</p>
      `,
    });

    console.log("Resend result:", result);

    if (result.error) {
      return Response.json(
        { error: result.error.message },
        { status: 500 }
      );
    }

    return Response.json({ success: true, data: result.data });
  } catch (error) {
    console.error("API error:", error);

    return Response.json(
      { error: "Failed to send enquiry." },
      { status: 500 }
    );
  }
}