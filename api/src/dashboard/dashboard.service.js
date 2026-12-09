"use strict";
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
var __runInitializers = (this && this.__runInitializers) || function (thisArg, initializers, value) {
    var useValue = arguments.length > 2;
    for (var i = 0; i < initializers.length; i++) {
        value = useValue ? initializers[i].call(thisArg, value) : initializers[i].call(thisArg);
    }
    return useValue ? value : void 0;
};
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
var __setFunctionName = (this && this.__setFunctionName) || function (f, name, prefix) {
    if (typeof name === "symbol") name = name.description ? "[".concat(name.description, "]") : "";
    return Object.defineProperty(f, "name", { configurable: true, value: prefix ? "".concat(prefix, " ", name) : name });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DashboardService = void 0;
var common_1 = require("@nestjs/common");
var client_1 = require("@prisma/client");
var DashboardService = function () {
    var _classDecorators = [(0, common_1.Injectable)()];
    var _classDescriptor;
    var _classExtraInitializers = [];
    var _classThis;
    var DashboardService = _classThis = /** @class */ (function () {
        function DashboardService_1(prisma) {
            this.prisma = prisma;
        }
        /**
         * Returns strictly anonymized, aggregated community health indicators
         * (zero patient names, phone numbers, DOBs, or individual IDs).
         */
        DashboardService_1.prototype.getCommunitySummary = function () {
            return __awaiter(this, void 0, void 0, function () {
                var _a, totalPatients, categories, appointmentGroups, infantAppointments, adherenceGroups, stockItems, clinics, visitCounts, _i, appointmentGroups_1, group, totalAppointments, visitCompletionRate, totalInfantVaccines, completedInfantVaccines, vaccinationCoverageRate, takenCount, missedDoseCount, totalAdherenceLogs, medicineAdherenceRate, patientsBySubCounty, _b, clinics_1, clinic, outOfStockCount, lowStockCount;
                var _c, _d, _e, _f, _g;
                return __generator(this, function (_h) {
                    switch (_h.label) {
                        case 0: return [4 /*yield*/, Promise.all([
                                this.prisma.patient.count(),
                                this.prisma.clientCategory.findMany({
                                    select: {
                                        name: true,
                                        _count: { select: { patients: true } },
                                    },
                                }),
                                this.prisma.appointment.groupBy({
                                    by: ['status'],
                                    _count: { _all: true },
                                }),
                                this.prisma.appointment.findMany({
                                    where: { patient: { patientType: client_1.PatientType.INFANT } },
                                    select: { title: true, status: true },
                                }),
                                this.prisma.medicationAdherence.groupBy({
                                    by: ['taken'],
                                    _count: { _all: true },
                                }),
                                this.prisma.medicationStock.findMany({
                                    select: {
                                        drugName: true,
                                        quantity: true,
                                        lowStockThreshold: true,
                                        clinic: { select: { subCounty: true } },
                                    },
                                }),
                                this.prisma.clinic.findMany({
                                    select: {
                                        subCounty: true,
                                        _count: { select: { patients: true } },
                                    },
                                }),
                            ])];
                        case 1:
                            _a = _h.sent(), totalPatients = _a[0], categories = _a[1], appointmentGroups = _a[2], infantAppointments = _a[3], adherenceGroups = _a[4], stockItems = _a[5], clinics = _a[6];
                            visitCounts = { PENDING: 0, COMPLETED: 0, MISSED: 0 };
                            for (_i = 0, appointmentGroups_1 = appointmentGroups; _i < appointmentGroups_1.length; _i++) {
                                group = appointmentGroups_1[_i];
                                visitCounts[group.status] = group._count._all;
                            }
                            totalAppointments = visitCounts.PENDING + visitCounts.COMPLETED + visitCounts.MISSED;
                            visitCompletionRate = totalAppointments > 0
                                ? Number(((visitCounts.COMPLETED / totalAppointments) * 100).toFixed(1))
                                : 0;
                            totalInfantVaccines = infantAppointments.length;
                            completedInfantVaccines = infantAppointments.filter(function (a) { return a.status === client_1.AppointmentStatus.COMPLETED; }).length;
                            vaccinationCoverageRate = totalInfantVaccines > 0
                                ? Number(((completedInfantVaccines / totalInfantVaccines) * 100).toFixed(1))
                                : 0;
                            takenCount = (_d = (_c = adherenceGroups.find(function (g) { return g.taken; })) === null || _c === void 0 ? void 0 : _c._count._all) !== null && _d !== void 0 ? _d : 0;
                            missedDoseCount = (_f = (_e = adherenceGroups.find(function (g) { return !g.taken; })) === null || _e === void 0 ? void 0 : _e._count._all) !== null && _f !== void 0 ? _f : 0;
                            totalAdherenceLogs = takenCount + missedDoseCount;
                            medicineAdherenceRate = totalAdherenceLogs > 0
                                ? Number(((takenCount / totalAdherenceLogs) * 100).toFixed(1))
                                : 0;
                            patientsBySubCounty = {};
                            for (_b = 0, clinics_1 = clinics; _b < clinics_1.length; _b++) {
                                clinic = clinics_1[_b];
                                patientsBySubCounty[clinic.subCounty] =
                                    ((_g = patientsBySubCounty[clinic.subCounty]) !== null && _g !== void 0 ? _g : 0) + clinic._count.patients;
                            }
                            outOfStockCount = stockItems.filter(function (s) { return s.quantity === 0; }).length;
                            lowStockCount = stockItems.filter(function (s) { return s.quantity > 0 && s.quantity <= s.lowStockThreshold; }).length;
                            return [2 /*return*/, {
                                    generatedAt: new Date().toISOString(),
                                    privacyNotice: 'Aggregated community metrics only. No private patient records exposed.',
                                    totals: {
                                        enrolledClients: totalPatients,
                                        totalAppointments: totalAppointments,
                                        vaccinationCoverageRate: vaccinationCoverageRate,
                                        visitCompletionRate: visitCompletionRate,
                                        medicineAdherenceRate: medicineAdherenceRate,
                                    },
                                    clientsByCategory: categories.map(function (c) { return ({
                                        category: c.name,
                                        count: c._count.patients,
                                    }); }),
                                    clientsBySubCounty: Object.entries(patientsBySubCounty).map(function (_a) {
                                        var subCounty = _a[0], count = _a[1];
                                        return ({
                                            subCounty: subCounty,
                                            count: count,
                                        });
                                    }),
                                    appointmentStatusBreakdown: visitCounts,
                                    inventoryHealth: {
                                        totalTrackedItems: stockItems.length,
                                        outOfStockCount: outOfStockCount,
                                        lowStockCount: lowStockCount,
                                    },
                                }];
                    }
                });
            });
        };
        return DashboardService_1;
    }());
    __setFunctionName(_classThis, "DashboardService");
    (function () {
        var _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        DashboardService = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return DashboardService = _classThis;
}();
exports.DashboardService = DashboardService;
