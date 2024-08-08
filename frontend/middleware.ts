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
    const url= request.nextUrl.clone();
    //Redirigir si ya esta autenticado al dashboard si intenta acceder a la pagina de login
    console.log('url:',url.pathname);
    if (token && url.pathname === '/') {
        url.pathname = "/dashboard";
        return NextResponse.redirect(url);
    }
    
    //Verificar rutas protegidas
    if (protectedRoutes.some((route) => url.pathname.startsWith(route))) {
        if (!token) {
            url.pathname = '/';
            return NextResponse.redirect(url);
        }
    }
    return NextResponse.next();
}

export const config = {
    matcher: [
        '/',
        '/dashboard/:path*', 
        '/projects/:path*',
        '/requirements/:path*'
    ],
};