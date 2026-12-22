import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { contactSchema } from "@/lib/contact-schema";
import { sendMessageNotification } from "@/lib/email";
import { prisma } from "@/lib/prisma";

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    const parsed = contactSchema.safeParse(await request.json());

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0].message },
        { status: 400 },
      );
    }

    const { name, email, phoneNumber, message } = parsed.data;

    // Save contact form data when the database is available. A transient database
    // outage should not block the primary contact flow.
    try {
      const contact = await prisma.contact.create({
        data: {
          name,
          email,
          phoneNumber,
          message,
        },
      });

      console.log("Contact saved to database:", contact.id);
    } catch (dbError) {
      console.warn("Contact database save skipped:", dbError);
    }

    // Send email notifications
    try {
      const userType = session?.user
        ? `(Logged-in User: ${session.user.name})`
        : "(Public User)";

      await sendMessageNotification(
        name,
        email,
        "Admin",
        "mahatoanish284@gmail.com",
        `Contact Form Submission\nFrom: ${name} ${userType}\nPhone: ${phoneNumber || "Not provided"}\n\nMessage:\n${message}`,
        "contact_form",
      );
    } catch (emailError) {
      console.error("Error sending email notification:", emailError);
      return NextResponse.json(
        {
          error:
            "Message could not be sent right now. Please email me directly.",
        },
        { status: 503 },
      );
    }

    return NextResponse.json(
      { message: "Message sent successfully" },
      { status: 201 },
    );
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      {
        error: "Message could not be sent right now. Please email me directly.",
      },
      { status: 500 },
    );
  }
}
