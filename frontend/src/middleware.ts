// auth middleware to protect routes in next js
import { NextResponse, NextRequest } from "next/server";

export function middleware(req : NextRequest) {
    const token = req.cookies.get("token")?.value;  
    if (!token) {
        return NextResponse.redirect(new URL("/login", req.url));
    }
    return NextResponse.next();
}

export const config = {
    matcher:[
        "/dashboard",
        "/create-bill",
        "/bills",
        "/profile"
    ]
}

