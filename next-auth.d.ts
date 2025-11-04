import "next-auth"

declare module "next-auth" {
  interface Session {
    user: {
      id: string
      email: string
      name: string
      organizationId: string
      role: string
    }
  }

  interface User {
    id: string
    email: string
    name: string
    organizationId: string
    role: string
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string
    organizationId: string
    role: string
  }
}

