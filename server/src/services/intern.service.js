
import prisma from "../config/prisma.js";

export const createInternService = async (data) => {
  const {
    name,
    email,
    phone,
    college,
    branch,
    duration,
    projectTitle,
  } = data;

  // Validation
  if (
    !name ||
    !email ||
    !phone ||
    !college ||
    !branch ||
    !duration
  ) {
    throw new Error("All required fields must be provided.");
  }

  // Check duplicate email
  const existingIntern = await prisma.intern.findUnique({
    where: {
      email: email.toLowerCase(),
    },
  });

  if (existingIntern) {
    throw new Error("Intern already exists.");
  }

  // Create intern
  const intern = await prisma.intern.create({
    data: {
      name,
      email: email.toLowerCase(),
      phone,
      college,
      branch,
      duration,
      projectTitle,
    },
  });

  return intern;
};

export const getAllInternsService = async () => {
  const interns = await prisma.intern.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });

  return interns;
};

export const getInternByIdService = async (id) => {
  const intern = await prisma.intern.findUnique({
    where: {
      id: Number(id),
    },
  });

  if (!intern) {
    throw new Error("Intern not found.");
  }

  return intern;
};

export const updateInternService = async (id, data) => {
  return await prisma.intern.update({
    where: {
      id: Number(id),
    },
    data,
  });
};

export const deleteInternService = async (id) => {
  return await prisma.intern.delete({
    where: {
      id: Number(id),
    },
  });
};

export const assignMentorService = async (internId, mentorId) => {

  const intern = await prisma.intern.findUnique({
    where: {
      id: Number(internId),
    },
  });

  if (!intern) {
    throw new Error("Intern not found.");
  }

  const mentor = await prisma.user.findUnique({
    where: {
      id: Number(mentorId),
    },
  });

  if (!mentor) {
    throw new Error("Mentor not found.");
  }

  if (mentor.role !== "MENTOR") {
    throw new Error("Selected user is not a mentor.");
  }

  return await prisma.intern.update({
    where: {
      id: Number(internId),
    },
    data: {
      mentorId: Number(mentorId),
      status: "ASSIGNED",
    },
  });
};

export const getRejectedInternsService = async () => {
  const interns = await prisma.intern.findMany({
    where: {
      status: "REJECTED",
    },
    include: {
      mentor: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
    },
  });

  return interns;
};

export const issueCertificateService = async (internId) => {
  const intern = await prisma.intern.findUnique({
    where: {
      id: Number(internId),
    },
  });

  if (!intern) {
    throw new Error("Intern not found.");
  }

  return await prisma.intern.update({
    where: {
      id: Number(internId),
    },
    data: {
      status: "CERTIFICATE_ISSUED",
      certificateIssuedAt: new Date(),
    },
  });
};

export const getCompletedInternsService = async () => {
  return await prisma.intern.findMany({
    where: {
      status: "COMPLETED",
    },
    include: {
      mentor: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
    },
  });
};

export const getCertificateIssuedInternsService = async () => {
  return await prisma.intern.findMany({
    where: {
      status: "CERTIFICATE_ISSUED",
    },
    include: {
      mentor: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
    },
  });
};

export const reassignMentorService = async (internId, mentorId) => {

  const mentor = await prisma.user.findUnique({
    where: {
      id: Number(mentorId),
    },
  });

  if (!mentor) {
    throw new Error("Mentor not found.");
  }

  if (mentor.role !== "MENTOR") {
    throw new Error("Selected user is not a mentor.");
  }

  return await prisma.intern.update({
    where: {
      id: Number(internId),
    },
    data: {
      mentorId: Number(mentorId),
      status: "ASSIGNED",

      rejectedReason: null,
      rejectedAt: null,
      rejectedBy: null,
    },
  });
};