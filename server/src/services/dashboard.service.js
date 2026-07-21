import prisma from "../config/prisma.js";

export const getDashboardStatsService = async () => {

  const totalInterns = await prisma.intern.count();

  const newInterns = await prisma.intern.count({
    where: {
      status: "NEW",
    },
  });

  const assigned = await prisma.intern.count({
    where: {
      status: "ASSIGNED",
    },
  });

  const accepted = await prisma.intern.count({
    where: {
      status: "ACCEPTED",
    },
  });

  const rejected = await prisma.intern.count({
    where: {
      status: "REJECTED",
    },
  });

  const completed = await prisma.intern.count({
    where: {
      status: "COMPLETED",
    },
  });

  const certificateIssued = await prisma.intern.count({
    where: {
      status: "CERTIFICATE_ISSUED",
    },
  });

  return {
    totalInterns,
    newInterns,
    assigned,
    accepted,
    rejected,
    completed,
    certificateIssued,
  };
};