import { createInternService } from "../services/intern.service.js";



export const createIntern = async (req, res) => {
       console.log("BODY =>", req.body);

  try {
    const intern = await createInternService(req.body);

    return res.status(201).json({
      success: true,
      message: "Intern Created Successfully",
      data: intern,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

import { getAllInternsService } from "../services/intern.service.js";

export const getAllInterns = async (req, res) => {
  try {
    const interns = await getAllInternsService();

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

import { getInternByIdService } from "../services/intern.service.js";

export const getInternById = async (req, res) => {
  try {
    const intern = await getInternByIdService(req.params.id);

    return res.status(200).json({
      success: true,
      data: intern,
    });
  } catch (error) {
    return res.status(404).json({
      success: false,
      message: error.message,
    });
  }
};

import { updateInternService } from "../services/intern.service.js";

export const updateIntern = async (req, res) => {
  try {
    const intern = await updateInternService(req.params.id, req.body);

    return res.status(200).json({
      success: true,
      message: "Intern Updated Successfully",
      data: intern,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};


export const deleteIntern = async (req, res) => {
  try {
    await deleteInternService(req.params.id);

    return res.status(200).json({
      success: true,
      message: "Intern Deleted Successfully",
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

import { assignMentorService } from "../services/intern.service.js";

export const assignMentor = async (req, res) => {
  try {
    const intern = await assignMentorService(
      req.params.id,
      req.body.mentorId
    );

    return res.status(200).json({
      success: true,
      message: "Mentor Assigned Successfully",
      data: intern,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

import { getRejectedInternsService } from "../services/intern.service.js";

export const getRejectedInterns = async (req, res) => {
  try {
    const interns = await getRejectedInternsService();

    return res.status(200).json({
      success: true,
      data: interns,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

import { issueCertificateService } from "../services/intern.service.js";

export const issueCertificate = async (req, res) => {
  try {
    const intern = await issueCertificateService(req.params.id);

    return res.status(200).json({
      success: true,
      message: "Certificate Issued Successfully",
      data: intern,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

import { getCompletedInternsService } from "../services/intern.service.js";

export const getCompletedInterns = async (req, res) => {
  try {
    const interns = await getCompletedInternsService();

    return res.status(200).json({
      success: true,
      data: interns,
    });

  } catch (error) {

    return res.status(400).json({
      success: false,
      message: error.message,
    });

  }
};

import { getCertificateIssuedInternsService, } from "../services/intern.service.js";

export const getCertificateIssuedInterns = async (req, res) => {
  try {
    const interns = await getCertificateIssuedInternsService();

    res.status(200).json({
      success: true,
      data: interns,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


import { reassignMentorService, } from "../services/intern.service.js";
export const reassignMentor = async (req, res) => {
  try {

    const { mentorId } = req.body;

    const intern = await reassignMentorService(
      req.params.id,
      mentorId
    );

    res.status(200).json({
      success: true,
      message: "Mentor Reassigned Successfully",
      data: intern,
    });

  } catch (error) {

    res.status(400).json({
      success: false,
      message: error.message,
    });

  }
};