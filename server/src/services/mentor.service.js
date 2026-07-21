import prisma from "../config/prisma.js";

export const getAssignedInternsService = async (mentorId) => {
  return await prisma.intern.findMany({
    where: {
      mentorId,
    },
    orderBy: {
      createdAt: "desc",
    },
  });
};

export const acceptInternService = async (internId, mentorId) => {

  const intern = await prisma.intern.findUnique({
    where: {
      id: Number(internId),
    },
  });

  if (!intern) {
    throw new Error("Intern not found.");
  }

  if (intern.mentorId !== mentorId) {
    throw new Error("This intern is not assigned to you.");
  }

  if (intern.status !== "ASSIGNED") {
    throw new Error("Intern cannot be accepted.");
  }

  return await prisma.intern.update({
    where: {
      id: Number(internId),
    },
    data: {
      status: "ACCEPTED",
      acceptedAt: new Date(),
    },
  });
};

export const rejectInternService = async (
  internId,
  mentorId,
  reason
) => {
  if (!reason) {
    throw new Error("Rejection reason is required.");
  }

  const intern = await prisma.intern.findUnique({
    where: {
      id: Number(internId),
    },
  });

  if (!intern) {
    throw new Error("Intern not found.");
  }

  if (intern.mentorId !== mentorId) {
    throw new Error("This intern is not assigned to you.");
  }

  return await prisma.intern.update({
    where: {
      id: Number(internId),
    },
    data: {
      status: "REJECTED",
      rejectedReason: reason,
      rejectedAt: new Date(),
      rejectedBy: mentorId,
    },
  });
};

export const completeInternService = async (internId, mentorId, mentorRemarks) => {
  const intern = await prisma.intern.findFirst({
    where: {
      id: Number(internId),
      mentorId,
    },
  });

  if (!intern) {
    throw new Error("Intern not found.");
  }

  if (intern.status !== "ACCEPTED") {
    throw new Error("Only accepted interns can be completed.");
  }

  return await prisma.intern.update({
    where: {
      id: Number(internId),
    },
    data: {
      status: "COMPLETED",
      mentorRemarks,
      completedAt: new Date(),
    },
  });
};