"use strict";
var __runInitializers = (this && this.__runInitializers) || function (thisArg, initializers, value) {
    var useValue = arguments.length > 2;
    for (var i = 0; i < initializers.length; i++) {
        value = useValue ? initializers[i].call(thisArg, value) : initializers[i].call(thisArg);
    }
    return useValue ? value : void 0;
};
var __esDecorate = (this && this.__esDecorate) || function (ctor, descriptorIn, decorators, contextIn, initializers, extraInitializers) {
    function accept(f) { if (f !== void 0 && typeof f !== "function") throw new TypeError("Function expected"); return f; }
    var kind = contextIn.kind, key = kind === "getter" ? "get" : kind === "setter" ? "set" : "value";
    var target = !descriptorIn && ctor ? contextIn["static"] ? ctor : ctor.prototype : null;
    var descriptor = descriptorIn || (target ? Object.getOwnPropertyDescriptor(target, contextIn.name) : {});
    var _, done = false;
    for (var i = decorators.length - 1; i >= 0; i--) {
        var context = {};
        for (var p in contextIn) context[p] = p === "access" ? {} : contextIn[p];
        for (var p in contextIn.access) context.access[p] = contextIn.access[p];
        context.addInitializer = function (f) { if (done) throw new TypeError("Cannot add initializers after decoration has completed"); extraInitializers.push(accept(f || null)); };
        var result = (0, decorators[i])(kind === "accessor" ? { get: descriptor.get, set: descriptor.set } : descriptor[key], context);
        if (kind === "accessor") {
            if (result === void 0) continue;
            if (result === null || typeof result !== "object") throw new TypeError("Object expected");
            if (_ = accept(result.get)) descriptor.get = _;
            if (_ = accept(result.set)) descriptor.set = _;
            if (_ = accept(result.init)) initializers.unshift(_);
        }
        else if (_ = accept(result)) {
            if (kind === "field") initializers.unshift(_);
            else descriptor[key] = _;
        }
    }
    if (target) Object.defineProperty(target, contextIn.name, descriptor);
    done = true;
};
var __setFunctionName = (this && this.__setFunctionName) || function (f, name, prefix) {
    if (typeof name === "symbol") name = name.description ? "[".concat(name.description, "]") : "";
    return Object.defineProperty(f, "name", { configurable: true, value: prefix ? "".concat(prefix, " ", name) : name });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppointmentsController = void 0;
var common_1 = require("@nestjs/common");
var client_1 = require("@prisma/client");
var jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
var roles_guard_1 = require("../auth/roles.guard");
var roles_decorator_1 = require("../auth/roles.decorator");
var AppointmentsController = function () {
    var _classDecorators = [(0, common_1.Controller)('appointments')];
    var _classDescriptor;
    var _classExtraInitializers = [];
    var _classThis;
    var _instanceExtraInitializers = [];
    var _create_decorators;
    var _findAll_decorators;
    var _updateStatus_decorators;
    var _triggerRemindersManually_decorators;
    var _getSmsLogs_decorators;
    var _handleUssdCallback_decorators;
    var AppointmentsController = _classThis = /** @class */ (function () {
        function AppointmentsController_1(appointmentsService, smsReminderCron, africasTalking) {
            this.appointmentsService = (__runInitializers(this, _instanceExtraInitializers), appointmentsService);
            this.smsReminderCron = smsReminderCron;
            this.africasTalking = africasTalking;
        }
        AppointmentsController_1.prototype.create = function (dto) {
            return this.appointmentsService.create(dto);
        };
        AppointmentsController_1.prototype.findAll = function (status, patientId) {
            return this.appointmentsService.findAll({ status: status, patientId: patientId });
        };
        AppointmentsController_1.prototype.updateStatus = function (id, dto) {
            return this.appointmentsService.updateStatus(id, dto);
        };
        AppointmentsController_1.prototype.triggerRemindersManually = function () {
            return this.smsReminderCron.processAppointmentReminders();
        };
        AppointmentsController_1.prototype.getSmsLogs = function () {
            return this.appointmentsService.getSmsLogs();
        };
        /**
         * Public webhook endpoint mimicking Africa's Talking USSD gateway callback.
         */
        AppointmentsController_1.prototype.handleUssdCallback = function (body) {
            return this.africasTalking.handleUssdCallback(body);
        };
        return AppointmentsController_1;
    }());
    __setFunctionName(_classThis, "AppointmentsController");
    (function () {
        var _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
        _create_decorators = [(0, common_1.Post)(), (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard), (0, roles_decorator_1.Roles)(client_1.Role.ADMIN, client_1.Role.CLINICIAN, client_1.Role.CHW)];
        _findAll_decorators = [(0, common_1.Get)(), (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard), (0, roles_decorator_1.Roles)(client_1.Role.ADMIN, client_1.Role.CLINICIAN, client_1.Role.CHW)];
        _updateStatus_decorators = [(0, common_1.Patch)(':id/status'), (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard), (0, roles_decorator_1.Roles)(client_1.Role.ADMIN, client_1.Role.CLINICIAN, client_1.Role.CHW)];
        _triggerRemindersManually_decorators = [(0, common_1.Post)('reminders/run'), (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard), (0, roles_decorator_1.Roles)(client_1.Role.ADMIN, client_1.Role.CLINICIAN)];
        _getSmsLogs_decorators = [(0, common_1.Get)('reminders/logs'), (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard), (0, roles_decorator_1.Roles)(client_1.Role.ADMIN, client_1.Role.CLINICIAN, client_1.Role.CHW)];
        _handleUssdCallback_decorators = [(0, common_1.Post)('ussd/callback'), (0, common_1.Header)('Content-Type', 'text/plain')];
        __esDecorate(_classThis, null, _create_decorators, { kind: "method", name: "create", static: false, private: false, access: { has: function (obj) { return "create" in obj; }, get: function (obj) { return obj.create; } }, metadata: _metadata }, null, _instanceExtraInitializers);
        __esDecorate(_classThis, null, _findAll_decorators, { kind: "method", name: "findAll", static: false, private: false, access: { has: function (obj) { return "findAll" in obj; }, get: function (obj) { return obj.findAll; } }, metadata: _metadata }, null, _instanceExtraInitializers);
        __esDecorate(_classThis, null, _updateStatus_decorators, { kind: "method", name: "updateStatus", static: false, private: false, access: { has: function (obj) { return "updateStatus" in obj; }, get: function (obj) { return obj.updateStatus; } }, metadata: _metadata }, null, _instanceExtraInitializers);
        __esDecorate(_classThis, null, _triggerRemindersManually_decorators, { kind: "method", name: "triggerRemindersManually", static: false, private: false, access: { has: function (obj) { return "triggerRemindersManually" in obj; }, get: function (obj) { return obj.triggerRemindersManually; } }, metadata: _metadata }, null, _instanceExtraInitializers);
        __esDecorate(_classThis, null, _getSmsLogs_decorators, { kind: "method", name: "getSmsLogs", static: false, private: false, access: { has: function (obj) { return "getSmsLogs" in obj; }, get: function (obj) { return obj.getSmsLogs; } }, metadata: _metadata }, null, _instanceExtraInitializers);
        __esDecorate(_classThis, null, _handleUssdCallback_decorators, { kind: "method", name: "handleUssdCallback", static: false, private: false, access: { has: function (obj) { return "handleUssdCallback" in obj; }, get: function (obj) { return obj.handleUssdCallback; } }, metadata: _metadata }, null, _instanceExtraInitializers);
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        AppointmentsController = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return AppointmentsController = _classThis;
}();
exports.AppointmentsController = AppointmentsController;
