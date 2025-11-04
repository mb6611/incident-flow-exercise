import { prisma } from "@/lib/prisma"

export async function getUserById(id: string) {
  return prisma.user.findUnique({
    where: { id }
  })
}

export async function getUserByEmail(email: string) {
  return prisma.user.findFirst({
    where: { email }
  })
}

export async function getUsersByOrganization(organizationId: string) {
  return prisma.user.findMany({
    where: { organizationId }
  })
}

