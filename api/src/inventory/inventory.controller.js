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
exports.InventoryController = void 0;
var common_1 = require("@nestjs/common");
var client_1 = require("@prisma/client");
var jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
var roles_guard_1 = require("../auth/roles.guard");
var roles_decorator_1 = require("../auth/roles.decorator");
var InventoryController = function () {
    var _classDecorators = [(0, common_1.Controller)('inventory'), (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard)];
    var _classDescriptor;
    var _classExtraInitializers = [];
    var _classThis;
    var _instanceExtraInitializers = [];
    var _listClinics_decorators;
    var _upsertStock_decorators;
    var _getClinicStock_decorators;
    var _getLowStockAlerts_decorators;
    var _findNearbyStock_decorators;
    var _createReferral_decorators;
    var _listReferrals_decorators;
    var _updateReferralStatus_decorators;
    var InventoryController = _classThis = /** @class */ (function () {
        function InventoryController_1(inventoryService) {
            this.inventoryService = (__runInitializers(this, _instanceExtraInitializers), inventoryService);
        }
        InventoryController_1.prototype.listClinics = function () {
            return this.inventoryService.listClinics();
        };
        InventoryController_1.prototype.upsertStock = function (dto) {
            return this.inventoryService.upsertStock(dto);
        };
        InventoryController_1.prototype.getClinicStock = function (clinicId) {
            return this.inventoryService.getClinicStock(clinicId);
        };
        InventoryController_1.prototype.getLowStockAlerts = function () {
            return this.inventoryService.getLowStockAlerts();
        };
        InventoryController_1.prototype.findNearbyStock = function (clinicId, drugName) {
            return this.inventoryService.findNearbyStock(clinicId, drugName);
        };
        InventoryController_1.prototype.createReferral = function (dto) {
            return this.inventoryService.createReferral(dto);
        };
        InventoryController_1.prototype.listReferrals = function (clinicId) {
            return this.inventoryService.listReferrals(clinicId);
        };
        InventoryController_1.prototype.updateReferralStatus = function (id, status) {
            return this.inventoryService.updateReferralStatus(id, status);
        };
        return InventoryController_1;
    }());
    __setFunctionName(_classThis, "InventoryController");
    (function () {
        var _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
        _listClinics_decorators = [(0, common_1.Get)('clinics')];
        _upsertStock_decorators = [(0, common_1.Post)('stock'), (0, roles_decorator_1.Roles)(client_1.Role.ADMIN, client_1.Role.CLINICIAN)];
        _getClinicStock_decorators = [(0, common_1.Get)('stock/:clinicId'), (0, roles_decorator_1.Roles)(client_1.Role.ADMIN, client_1.Role.CLINICIAN, client_1.Role.CHW)];
        _getLowStockAlerts_decorators = [(0, common_1.Get)('low-stock'), (0, roles_decorator_1.Roles)(client_1.Role.ADMIN, client_1.Role.CLINICIAN, client_1.Role.CHW)];
        _findNearbyStock_decorators = [(0, common_1.Get)('nearby-stock'), (0, roles_decorator_1.Roles)(client_1.Role.ADMIN, client_1.Role.CLINICIAN, client_1.Role.CHW)];
        _createReferral_decorators = [(0, common_1.Post)('referrals'), (0, roles_decorator_1.Roles)(client_1.Role.ADMIN, client_1.Role.CLINICIAN, client_1.Role.CHW)];
        _listReferrals_decorators = [(0, common_1.Get)('referrals'), (0, roles_decorator_1.Roles)(client_1.Role.ADMIN, client_1.Role.CLINICIAN, client_1.Role.CHW)];
        _updateReferralStatus_decorators = [(0, common_1.Patch)('referrals/:id/status'), (0, roles_decorator_1.Roles)(client_1.Role.ADMIN, client_1.Role.CLINICIAN)];
        __esDecorate(_classThis, null, _listClinics_decorators, { kind: "method", name: "listClinics", static: false, private: false, access: { has: function (obj) { return "listClinics" in obj; }, get: function (obj) { return obj.listClinics; } }, metadata: _metadata }, null, _instanceExtraInitializers);
        __esDecorate(_classThis, null, _upsertStock_decorators, { kind: "method", name: "upsertStock", static: false, private: false, access: { has: function (obj) { return "upsertStock" in obj; }, get: function (obj) { return obj.upsertStock; } }, metadata: _metadata }, null, _instanceExtraInitializers);
        __esDecorate(_classThis, null, _getClinicStock_decorators, { kind: "method", name: "getClinicStock", static: false, private: false, access: { has: function (obj) { return "getClinicStock" in obj; }, get: function (obj) { return obj.getClinicStock; } }, metadata: _metadata }, null, _instanceExtraInitializers);
        __esDecorate(_classThis, null, _getLowStockAlerts_decorators, { kind: "method", name: "getLowStockAlerts", static: false, private: false, access: { has: function (obj) { return "getLowStockAlerts" in obj; }, get: function (obj) { return obj.getLowStockAlerts; } }, metadata: _metadata }, null, _instanceExtraInitializers);
        __esDecorate(_classThis, null, _findNearbyStock_decorators, { kind: "method", name: "findNearbyStock", static: false, private: false, access: { has: function (obj) { return "findNearbyStock" in obj; }, get: function (obj) { return obj.findNearbyStock; } }, metadata: _metadata }, null, _instanceExtraInitializers);
        __esDecorate(_classThis, null, _createReferral_decorators, { kind: "method", name: "createReferral", static: false, private: false, access: { has: function (obj) { return "createReferral" in obj; }, get: function (obj) { return obj.createReferral; } }, metadata: _metadata }, null, _instanceExtraInitializers);
        __esDecorate(_classThis, null, _listReferrals_decorators, { kind: "method", name: "listReferrals", static: false, private: false, access: { has: function (obj) { return "listReferrals" in obj; }, get: function (obj) { return obj.listReferrals; } }, metadata: _metadata }, null, _instanceExtraInitializers);
        __esDecorate(_classThis, null, _updateReferralStatus_decorators, { kind: "method", name: "updateReferralStatus", static: false, private: false, access: { has: function (obj) { return "updateReferralStatus" in obj; }, get: function (obj) { return obj.updateReferralStatus; } }, metadata: _metadata }, null, _instanceExtraInitializers);
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        InventoryController = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return InventoryController = _classThis;
}();
exports.InventoryController = InventoryController;
