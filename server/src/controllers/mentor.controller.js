
import {
  getAssignedInternsService,
  acceptInternService,
  rejectInternService,
  completeInternService,
} from "../services/mentor.service.js";

export const completeIntern = async (req, res) => {
  try {
    const intern = await completeInternService(
      req.params.id,
      req.user.id,
      req.body.mentorRemarks
    );

    return res.status(200).json({
      success: true,
      message: "Intern Completed Successfully",
      data: intern,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const rejectIntern = async (req, res) => {
  try {
    const intern = await rejectInternService(
      req.params.id,
      req.user.id,
      req.body.reason
    );

    return res.status(200).json({
      success: true,
      message: "Intern Rejected Successfully",
      data: intern,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const getAssignedInterns = async (req, res) => {
  try {
    const interns = await getAssignedInternsService(req.user.id);

    return res.status(200).json({
      success: true,
      data: interns,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};



export const acceptIntern = async (req, res) => {
  try {
    const intern = await acceptInternService(
      req.params.id,
      req.user.id
    );

    return res.status(200).json({
      success: true,
      message: "Intern Accepted Successfully",
      data: intern,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};