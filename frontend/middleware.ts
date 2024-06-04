import { NextResponse } from "next/server";
import type { NextRequest } from "next/server"; 

//Definir las rutas que se deben proteger
const protectedRoutes = [
    "/dashboard",
    "/projects",
    "/requirements",
];

export function middleware(request: NextRequest) {
    const token = request.cookies.get("token")?.value;
    if (protectedRoutes.some((route) => request.nextUrl.pathname.startsWith(route))) {
        if (!token) {
            const loginURL = new URL("/", request.nextUrl.origin);
            return NextResponse.redirect(loginURL.href);
        }
    }
    return NextResponse.next();
}

export const config = {
    matcher: [
        '/dashboard/:path*', 
        '/projects/:path*',
        '/requirements/:path*'
    ],
};