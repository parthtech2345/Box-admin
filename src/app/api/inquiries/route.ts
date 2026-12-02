import { NextRequest, NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { getDb } from "@/lib/mongodb";

export async function GET() {
  try {
    const db = await getDb();
    if (!db) {
      return NextResponse.json(
        { success: false, message: "Database connection unavailable" },
        { status: 500 }
      );
    }

    const docs = await db
      .collection("inquiries")
      .find({})
      .sort({ createdAt: -1 })
      .toArray();

    const inquiries = docs.map((doc) => ({
      ...doc,
      _id: doc._id.toString(),
    }));

    return NextResponse.json({ success: true, inquiries });
  } catch (error: any) {
    console.error("Failed to fetch inquiries:", error);
    return NextResponse.json(
      { success: false, message: error.message || "Failed to fetch inquiries" },
      { status: 500 }
    );
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const { id, status } = await req.json();
    if (!id || !status) {
      return NextResponse.json(
        { success: false, message: "Inquiry ID and status are required" },
        { status: 400 }
      );
    }

    const db = await getDb();
    if (!db) {
      return NextResponse.json(
        { success: false, message: "Database connection unavailable" },
        { status: 500 }
      );
    }

    await db
      .collection("inquiries")
      .updateOne({ _id: new ObjectId(id) }, { $set: { status } });

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("Failed to update inquiry status:", error);
    return NextResponse.json(
      { success: false, message: error.message || "Failed to update status" },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { id } = await req.json();
    if (!id) {
      return NextResponse.json(
        { success: false, message: "Inquiry ID is required" },
        { status: 400 }
      );
    }

    const db = await getDb();
    if (!db) {
      return NextResponse.json(
        { success: false, message: "Database connection unavailable" },
        { status: 500 }
      );
    }

    await db.collection("inquiries").deleteOne({ _id: new ObjectId(id) });
    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("Failed to delete inquiry:", error);
    return NextResponse.json(
      { success: false, message: error.message || "Failed to delete inquiry" },
      { status: 500 }
    );
  }
}
