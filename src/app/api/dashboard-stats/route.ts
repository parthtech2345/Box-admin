import { NextResponse } from "next/server";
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

    const [
      productsCount,
      industriesCount,
      machineryCount,
      blogsCount,
      inquiriesCount,
      recentInquiries,
    ] = await Promise.all([
      db.collection("products").countDocuments(),
      db.collection("industries").countDocuments(),
      db.collection("website_machinery_items").countDocuments(),
      db.collection("blogs").countDocuments(),
      db.collection("inquiries").countDocuments(),
      db
        .collection("inquiries")
        .find({})
        .sort({ createdAt: -1 })
        .limit(5)
        .toArray(),
    ]);

    const cleanInquiries = recentInquiries.map((doc) => ({
      ...doc,
      _id: doc._id.toString(),
    }));

    return NextResponse.json({
      success: true,
      stats: {
        products: productsCount,
        industries: industriesCount,
        machinery: machineryCount,
        blogs: blogsCount,
        inquiries: inquiriesCount,
      },
      recentInquiries: cleanInquiries,
    });
  } catch (error: any) {
    console.error("Dashboard stats error:", error);
    return NextResponse.json(
      { success: false, message: error.message || "Failed to load dashboard stats" },
      { status: 500 }
    );
  }
}
