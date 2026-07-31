import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const configFilePath = path.join(process.cwd(), 'data', 'config.json');

export async function GET() {
  try {
    if (!fs.existsSync(configFilePath)) {
      return NextResponse.json({ error: 'Config file not found' }, { status: 404 });
    }
    const fileData = fs.readFileSync(configFilePath, 'utf8');
    const jsonContent = JSON.parse(fileData);
    return NextResponse.json(jsonContent);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to read config' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const updatedData = await request.json();
    fs.writeFileSync(configFilePath, JSON.stringify(updatedData, null, 2), 'utf8');
    return NextResponse.json({ success: true, message: 'Content updated successfully!' });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to save content' }, { status: 500 });
  }
}
