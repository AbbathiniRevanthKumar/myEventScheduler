"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.jobQueueName = exports.JobEventType = exports.JOB_TYPES = void 0;
var JOB_TYPES;
(function (JOB_TYPES) {
    JOB_TYPES["SEND_EMAIL"] = "send_email";
    JOB_TYPES["TRIGGER_API"] = "trigger_api";
    JOB_TYPES["WEBHOOK_CALL"] = "webook_call";
})(JOB_TYPES || (exports.JOB_TYPES = JOB_TYPES = {}));
var JobEventType;
(function (JobEventType) {
    JobEventType["CREATED"] = "CREATED";
    JobEventType["QUEUED"] = "QUEUED";
    JobEventType["RUNNING"] = "RUNNING";
    JobEventType["RETRYING"] = "RETRYING";
    JobEventType["FAILED"] = "FAILED";
    JobEventType["COMPLETED"] = "COMPLETED";
    JobEventType["CANCELLED"] = "CANCELLED";
})(JobEventType || (exports.JobEventType = JobEventType = {}));
exports.jobQueueName = "jobs";
