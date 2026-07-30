'use strict';

const reportService = require('../services/report.service');
const { sendSuccess } = require('../utils/apiResponse');

async function createReport(req, res) {
  const report = await reportService.createReport(req.user.id, req.body);
  return sendSuccess(res, { report }, 201);
}

async function getReportsAdmin(req, res) {
  const reports = await reportService.getReportsAdmin();
  return sendSuccess(res, { reports });
}

async function updateReportStatus(req, res) {
  const report = await reportService.updateReportStatus(req.params.id, req.body);
  return sendSuccess(res, { report });
}

async function createDispute(req, res) {
  const dispute = await reportService.createDispute(req.user.id, req.body);
  return sendSuccess(res, { dispute }, 201);
}

async function getDisputesAdmin(req, res) {
  const disputes = await reportService.getDisputesAdmin();
  return sendSuccess(res, { disputes });
}

async function updateDisputeStatus(req, res) {
  const dispute = await reportService.updateDisputeStatus(req.params.id, req.body);
  return sendSuccess(res, { dispute });
}

module.exports = {
  createReport,
  getReportsAdmin,
  updateReportStatus,
  createDispute,
  getDisputesAdmin,
  updateDisputeStatus,
};
