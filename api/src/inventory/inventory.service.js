"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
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
exports.InventoryService = void 0;
var common_1 = require("@nestjs/common");
var InventoryService = function () {
    var _classDecorators = [(0, common_1.Injectable)()];
    var _classDescriptor;
    var _classExtraInitializers = [];
    var _classThis;
    var InventoryService = _classThis = /** @class */ (function () {
        function InventoryService_1(prisma) {
            this.prisma = prisma;
        }
        InventoryService_1.prototype.listClinics = function () {
            return __awaiter(this, void 0, void 0, function () {
                return __generator(this, function (_a) {
                    return [2 /*return*/, this.prisma.clinic.findMany({
                            include: { inventory: true },
                            orderBy: { name: 'asc' },
                        })];
                });
            });
        };
        InventoryService_1.prototype.upsertStock = function (dto) {
            return __awaiter(this, void 0, void 0, function () {
                var clinic;
                var _a, _b;
                return __generator(this, function (_c) {
                    switch (_c.label) {
                        case 0: return [4 /*yield*/, this.prisma.clinic.findUnique({ where: { id: dto.clinicId } })];
                        case 1:
                            clinic = _c.sent();
                            if (!clinic) {
                                throw new common_1.NotFoundException("Clinic ".concat(dto.clinicId, " not found"));
                            }
                            return [2 /*return*/, this.prisma.medicationStock.upsert({
                                    where: {
                                        clinicId_drugName: {
                                            clinicId: dto.clinicId,
                                            drugName: dto.drugName,
                                        },
                                    },
                                    update: {
                                        quantity: dto.quantity,
                                        unit: dto.unit,
                                        lowStockThreshold: (_a = dto.lowStockThreshold) !== null && _a !== void 0 ? _a : 10,
                                    },
                                    create: {
                                        clinicId: dto.clinicId,
                                        drugName: dto.drugName,
                                        quantity: dto.quantity,
                                        unit: dto.unit,
                                        lowStockThreshold: (_b = dto.lowStockThreshold) !== null && _b !== void 0 ? _b : 10,
                                    },
                                    include: { clinic: { select: { id: true, name: true, subCounty: true } } },
                                })];
                    }
                });
            });
        };
        InventoryService_1.prototype.getClinicStock = function (clinicId) {
            return __awaiter(this, void 0, void 0, function () {
                return __generator(this, function (_a) {
                    return [2 /*return*/, this.prisma.medicationStock.findMany({
                            where: { clinicId: clinicId },
                            orderBy: { drugName: 'asc' },
                        })];
                });
            });
        };
        InventoryService_1.prototype.getLowStockAlerts = function () {
            return __awaiter(this, void 0, void 0, function () {
                var allStock;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0: return [4 /*yield*/, this.prisma.medicationStock.findMany({
                                include: { clinic: { select: { id: true, name: true, subCounty: true } } },
                                orderBy: { quantity: 'asc' },
                            })];
                        case 1:
                            allStock = _a.sent();
                            return [2 /*return*/, allStock
                                    .filter(function (item) { return item.quantity <= item.lowStockThreshold; })
                                    .map(function (item) { return (__assign(__assign({}, item), { severity: item.quantity === 0 ? 'OUT_OF_STOCK' : 'LOW_STOCK' })); })];
                    }
                });
            });
        };
        /**
         * Finds nearby facilities that currently have stock of the requested drug,
         * ranked by Haversine distance (km) from the requesting clinic.
         */
        InventoryService_1.prototype.findNearbyStock = function (clinicId, drugName) {
            return __awaiter(this, void 0, void 0, function () {
                var originClinic, candidates;
                var _this = this;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0: return [4 /*yield*/, this.prisma.clinic.findUnique({ where: { id: clinicId } })];
                        case 1:
                            originClinic = _a.sent();
                            if (!originClinic) {
                                throw new common_1.NotFoundException("Origin clinic ".concat(clinicId, " not found"));
                            }
                            return [4 /*yield*/, this.prisma.medicationStock.findMany({
                                    where: {
                                        drugName: { contains: drugName, mode: 'insensitive' },
                                        quantity: { gt: 0 },
                                        clinicId: { not: clinicId },
                                    },
                                    include: { clinic: true },
                                })];
                        case 2:
                            candidates = _a.sent();
                            return [2 /*return*/, candidates
                                    .map(function (item) { return ({
                                    clinicId: item.clinic.id,
                                    clinicName: item.clinic.name,
                                    subCounty: item.clinic.subCounty,
                                    drugName: item.drugName,
                                    availableQuantity: item.quantity,
                                    unit: item.unit,
                                    distanceKm: Number(_this.haversineKm(originClinic.latitude, originClinic.longitude, item.clinic.latitude, item.clinic.longitude).toFixed(2)),
                                }); })
                                    .sort(function (a, b) { return a.distanceKm - b.distanceKm; })];
                    }
                });
            });
        };
        InventoryService_1.prototype.createReferral = function (dto) {
            return __awaiter(this, void 0, void 0, function () {
                var _a, patient, fromClinic, toClinic;
                var _b;
                return __generator(this, function (_c) {
                    switch (_c.label) {
                        case 0:
                            if (dto.fromClinicId === dto.toClinicId) {
                                throw new common_1.BadRequestException('Origin and destination clinics must be different');
                            }
                            return [4 /*yield*/, Promise.all([
                                    this.prisma.patient.findUnique({ where: { id: dto.patientId } }),
                                    this.prisma.clinic.findUnique({ where: { id: dto.fromClinicId } }),
                                    this.prisma.clinic.findUnique({ where: { id: dto.toClinicId } }),
                                ])];
                        case 1:
                            _a = _c.sent(), patient = _a[0], fromClinic = _a[1], toClinic = _a[2];
                            if (!patient)
                                throw new common_1.NotFoundException("Patient ".concat(dto.patientId, " not found"));
                            if (!fromClinic)
                                throw new common_1.NotFoundException("From clinic ".concat(dto.fromClinicId, " not found"));
                            if (!toClinic)
                                throw new common_1.NotFoundException("Destination clinic ".concat(dto.toClinicId, " not found"));
                            return [2 /*return*/, this.prisma.referral.create({
                                    data: {
                                        patientId: dto.patientId,
                                        fromClinicId: dto.fromClinicId,
                                        toClinicId: dto.toClinicId,
                                        drugName: dto.drugName,
                                        reason: (_b = dto.reason) !== null && _b !== void 0 ? _b : "Stock-out of ".concat(dto.drugName, " at ").concat(fromClinic.name),
                                    },
                                    include: {
                                        patient: { select: { id: true, fullName: true, phoneNumber: true } },
                                        fromClinic: { select: { id: true, name: true, subCounty: true } },
                                        toClinic: { select: { id: true, name: true, subCounty: true } },
                                    },
                                })];
                    }
                });
            });
        };
        InventoryService_1.prototype.listReferrals = function (clinicId) {
            return __awaiter(this, void 0, void 0, function () {
                return __generator(this, function (_a) {
                    return [2 /*return*/, this.prisma.referral.findMany({
                            where: clinicId
                                ? { OR: [{ fromClinicId: clinicId }, { toClinicId: clinicId }] }
                                : undefined,
                            include: {
                                patient: { select: { id: true, fullName: true, patientType: true } },
                                fromClinic: { select: { id: true, name: true, subCounty: true } },
                                toClinic: { select: { id: true, name: true, subCounty: true } },
                            },
                            orderBy: { createdAt: 'desc' },
                        })];
                });
            });
        };
        InventoryService_1.prototype.updateReferralStatus = function (id, status) {
            return __awaiter(this, void 0, void 0, function () {
                var referral;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0: return [4 /*yield*/, this.prisma.referral.findUnique({ where: { id: id } })];
                        case 1:
                            referral = _a.sent();
                            if (!referral) {
                                throw new common_1.NotFoundException("Referral ".concat(id, " not found"));
                            }
                            return [2 /*return*/, this.prisma.referral.update({
                                    where: { id: id },
                                    data: { status: status },
                                })];
                    }
                });
            });
        };
        InventoryService_1.prototype.haversineKm = function (lat1, lon1, lat2, lon2) {
            var toRad = function (deg) { return (deg * Math.PI) / 180; };
            var R = 6371;
            var dLat = toRad(lat2 - lat1);
            var dLon = toRad(lon2 - lon1);
            var a = Math.pow(Math.sin(dLat / 2), 2) +
                Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.pow(Math.sin(dLon / 2), 2);
            return 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        };
        return InventoryService_1;
    }());
    __setFunctionName(_classThis, "InventoryService");
    (function () {
        var _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        InventoryService = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return InventoryService = _classThis;
}();
exports.InventoryService = InventoryService;
