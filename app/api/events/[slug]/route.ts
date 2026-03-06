// url will look like -> /api/events/:slug (e.g /api/events/tech-conference-2026)

import { Event, IEvent } from "@/database";
import { connectToDatabase } from "@/lib/mongodb";
import { NextRequest, NextResponse } from "next/server";

type RouteParams = {
  params: Promise<{ slug: string }>;
};

/**
 * Get /api/events/[slug] - Fetch a single event by slug
 */
export async function GET(req: NextRequest, { params }: RouteParams) {
  try {
    // connect to database
    await connectToDatabase();

    // wait and extract slug from params
    const { slug } = await params;

    // Validate slug parameter
    if (!slug || typeof slug !== "string" || slug.trim() === "") {
      return NextResponse.json(
        { message: "Invalid or missing slug parameter" },
        { status: 400 },
      );
    }

    // Sanitized slug (remove any potential malicious input)
    const sanitizedSlug = slug.trim().toLowerCase();

    // Find event by slug
    const event: IEvent | null = await Event.findOne({
      slug: sanitizedSlug,
    }).lean();

    // Handle event not found
    if (!event) {
      return NextResponse.json(
        { message: `Event with slug '${sanitizedSlug}' not found` },
        { status: 404 },
      );
    }

    // Return success response with event data
    return NextResponse.json(
      { message: "Event fetched successfully", event },
      { status: 200 },
    );
  } catch (e) {
    // Log error for debugging (only in development)
    if (process.env.NODE_ENV === "development") {
      console.error("Error fetching event by slug:", e);
    }

    // Handle specific error cases (e.g. database connection issues)
    if (e instanceof Error) {
      // Handle database connection errors
      if (e.message.includes("Failed to connect to MongoDB")) {
        return NextResponse.json(
          { message: "Database connection error", error: e.message },
          { status: 500 },
        );
      }

      // Return generic error response for other types of errors
      return NextResponse.json(
        { message: "Failed to fetch event", error: e.message },
        { status: 500 },
      );
    }

    // Handle Unknown error
    return NextResponse.json(
      { message: "Failed to fetch event", error: "Unknown error occurred" },
      { status: 500 },
    );
  }
}
