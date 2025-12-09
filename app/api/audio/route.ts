import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { prompt, model, useKaggle} = body;

        console.log("Received video generation request with prompt:", prompt);
        console.log("Model:", model);
        console.log("Use Kaggle:", useKaggle);

        if (!prompt) {
            return NextResponse.json(
                { error: 'Prompt is required' },
                { status: 400 }
            );
        }

        const backendUrl = process.env.BACKEND_URL || 'http://localhost:5000';
        const response = await fetch(`${backendUrl}/api/generate/audio`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                prompt,
                model,
                use_kaggle: useKaggle,
            }),
        });

        const data = await response.json();
        // console.log("Backend response data:", data);

        return NextResponse.json(data, { status: 200 });

    } catch (error) {
        console.error('Error in image generation API:', error);
        return NextResponse.json(
            { error: 'Failed to call backend' },
            { status: 500 }
        );
    }
}
