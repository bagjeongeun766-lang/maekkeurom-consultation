import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const notionApiKey = process.env.NOTION_API_KEY;
    const databaseId = process.env.NOTION_DATABASE_ID;

    if (!notionApiKey || !databaseId) {
      // In development/demo mode, just log and return success
      console.log("[Notion API] Demo mode - data received:", JSON.stringify(body, null, 2));
      return NextResponse.json({
        success: true,
        message: "Demo mode: data logged (configure NOTION_API_KEY and NOTION_DATABASE_ID for production)",
      });
    }

    const response = await fetch("https://api.notion.com/v1/pages", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${notionApiKey}`,
        "Content-Type": "application/json",
        "Notion-Version": "2022-06-28",
      },
      body: JSON.stringify({
        parent: { database_id: databaseId },
        properties: {
          "프로그램": {
            title: [{ text: { content: body.programType || "" } }],
          },
          "고객명": {
            rich_text: [{ text: { content: body.clientName || "" } }],
          },
          "상담일시": {
            date: { start: body.createdAt || new Date().toISOString() },
          },
          "상담결과": {
            rich_text: [
              {
                text: {
                  content: JSON.stringify(body.results || {}).slice(0, 2000),
                },
              },
            ],
          },
        },
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      return NextResponse.json(
        { success: false, error },
        { status: response.status }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: String(error) },
      { status: 500 }
    );
  }
}
