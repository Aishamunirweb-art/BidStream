'use strict';

const Report = require('../models/Report');
const Dispute = require('../models/Dispute');

// Reports
async function createReport(reporterId, data) {
  const report = await Report.create({
    reporter: reporterId,
    ...data,
  });
  return report;
}

async function getReportsAdmin() {
  const reports = await Report.find()
    .populate('reporter', 'name email')
    .sort({ createdAt: -1 });
  return reports;
}

async function updateReportStatus(reportId, { status, resolution }) {
  const report = await Report.findByIdAndUpdate(
    reportId,
    { status, resolution },
    { new: true }
  );
  return report;
}

// Disputes
async function createDispute(raisedById, data) {
  const dispute = await Dispute.create({
    raisedBy: raisedById,
    ...data,
  });
  return dispute;
}

async function getDisputesAdmin() {
  const disputes = await Dispute.find()
    .populate('raisedBy', 'name email')
    .populate('against', 'name email')
    .populate('order')
    .sort({ createdAt: -1 });
  return disputes;
}

async function updateDisputeStatus(disputeId, { status, resolution }) {
  const dispute = await Dispute.findByIdAndUpdate(
    disputeId,
    { status, resolution },
    { new: true }
  );
  return dispute;
}

module.exports = {
  createReport,
  getReportsAdmin,
  updateReportStatus,
  createDispute,
  getDisputesAdmin,
  updateDisputeStatus,
};
