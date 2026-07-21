import { getDashboardStatsService } from "../services/dashboard.service.js";

export const getDashboardStats = async (req, res) => {
  try {

    const stats = await getDashboardStatsService();

    return res.status(200).json({
      success: true,
      data: stats,
    });

  } catch (error) {

    return res.status(400).json({
      success: false,
      message: error.message,
    });

  }
};