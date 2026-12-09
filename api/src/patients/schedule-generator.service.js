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
var __setFunctionName = (this && this.__setFunctionName) || function (f, name, prefix) {
    if (typeof name === "symbol") name = name.description ? "[".concat(name.description, "]") : "";
    return Object.defineProperty(f, "name", { configurable: true, value: prefix ? "".concat(prefix, " ", name) : name });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ScheduleGeneratorService = void 0;
var common_1 = require("@nestjs/common");
var client_1 = require("@prisma/client");
var ScheduleGeneratorService = function () {
    var _classDecorators = [(0, common_1.Injectable)()];
    var _classDescriptor;
    var _classExtraInitializers = [];
    var _classThis;
    var ScheduleGeneratorService = _classThis = /** @class */ (function () {
        function ScheduleGeneratorService_1() {
        }
        /**
         * Generates a clinical timeline of upcoming prenatal checkups, postnatal visits,
         * or KEPI childhood immunizations based on patientType, category, DOB, or EDD.
         */
        ScheduleGeneratorService_1.prototype.generateTimeline = function (params) {
            var patientType = params.patientType, categoryName = params.categoryName, dateOfBirth = params.dateOfBirth, expectedDeliveryDate = params.expectedDeliveryDate;
            var normalizedCategory = categoryName.toLowerCase();
            if (patientType === client_1.PatientType.INFANT || normalizedCategory.includes('infant')) {
                return this.generateInfantImmunizationSchedule(dateOfBirth);
            }
            if (normalizedCategory.includes('nursing')) {
                return this.generatePostnatalSchedule(new Date());
            }
            return this.generatePrenatalSchedule(expectedDeliveryDate !== null && expectedDeliveryDate !== void 0 ? expectedDeliveryDate : this.addDays(new Date(), 180));
        };
        ScheduleGeneratorService_1.prototype.generateInfantImmunizationSchedule = function (dob) {
            var _this = this;
            var milestones = [
                { days: 0, title: 'BCG Vaccine & Birth Polio (OPV 0)', notes: 'At birth - KEPI baseline immunization' },
                { days: 42, title: 'OPV 1, Pentavalent 1, PCV-10 (1), Rotavirus 1', notes: '6 weeks immunization visit' },
                { days: 70, title: 'OPV 2, Pentavalent 2, PCV-10 (2), Rotavirus 2', notes: '10 weeks immunization visit' },
                { days: 98, title: 'OPV 3, IPV, Pentavalent 3, PCV-10 (3)', notes: '14 weeks immunization visit' },
                { days: 180, title: 'Vitamin A Supplementation (100,000 IU)', notes: '6 months growth monitoring & Vitamin A' },
                { days: 270, title: 'Measles-Rubella 1 Vaccine', notes: '9 months immunization visit' },
                { days: 540, title: 'Measles-Rubella 2 Vaccine', notes: '18 months booster visit' },
            ];
            return milestones.map(function (m) { return ({
                title: m.title,
                scheduledDate: _this.addDays(dob, m.days),
                notes: m.notes,
            }); });
        };
        ScheduleGeneratorService_1.prototype.generatePrenatalSchedule = function (edd) {
            var _this = this;
            // 40-week gestation; estimate LMP as EDD - 280 days
            var lmp = this.addDays(edd, -280);
            var visits = [
                { week: 12, title: 'ANC Visit 1 & Baseline Lab Screening', notes: 'Start Iron & Folic Acid (IFAS), TT1' },
                { week: 20, title: 'ANC Visit 2 & Tetanus Toxoid (TT2)', notes: 'IPTp-SP Dose 1 & fetal growth check' },
                { week: 26, title: 'ANC Visit 3 & IPTp-SP Dose 2', notes: 'Blood pressure & hemoglobin check' },
                { week: 30, title: 'ANC Visit 4 & Nutrition Counseling', notes: 'Birth preparedness plan review' },
                { week: 34, title: 'ANC Visit 5 & IPTp-SP Dose 3', notes: 'Fetal presentation check' },
                { week: 36, title: 'ANC Visit 6 & Delivery Readiness', notes: 'Confirm skilled birth attendance plan' },
                { week: 38, title: 'ANC Visit 7', notes: 'Late third-trimester monitoring' },
                { week: 40, title: 'ANC Visit 8 (Term Review)', notes: 'Expected delivery assessment' },
            ];
            var today = new Date();
            var upcoming = visits
                .map(function (v) { return ({
                title: v.title,
                scheduledDate: _this.addDays(lmp, v.week * 7),
                notes: v.notes,
            }); })
                .filter(function (v) { return v.scheduledDate >= _this.addDays(today, -7); });
            // Ensure at least one immediate follow-up is scheduled if EDD is very close
            if (upcoming.length === 0) {
                upcoming.push({
                    title: 'Immediate ANC Term Assessment',
                    scheduledDate: this.addDays(today, 2),
                    notes: 'Close-to-term prenatal review',
                });
            }
            return upcoming;
        };
        ScheduleGeneratorService_1.prototype.generatePostnatalSchedule = function (anchorDate) {
            return [
                {
                    title: 'PNC 2-Week Postnatal Checkup',
                    scheduledDate: this.addDays(anchorDate, 14),
                    notes: 'Maternal recovery & breastfeeding support',
                },
                {
                    title: 'PNC 6-Week Review & Vitamin A Supplementation',
                    scheduledDate: this.addDays(anchorDate, 42),
                    notes: 'Postpartum family planning & maternal nutrition',
                },
                {
                    title: 'PNC 6-Month Lactation & Adherence Check',
                    scheduledDate: this.addDays(anchorDate, 180),
                    notes: 'Complementary feeding & medication adherence review',
                },
            ];
        };
        ScheduleGeneratorService_1.prototype.addDays = function (date, days) {
            var result = new Date(date.getTime());
            result.setDate(result.getDate() + days);
            return result;
        };
        return ScheduleGeneratorService_1;
    }());
    __setFunctionName(_classThis, "ScheduleGeneratorService");
    (function () {
        var _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        ScheduleGeneratorService = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return ScheduleGeneratorService = _classThis;
}();
exports.ScheduleGeneratorService = ScheduleGeneratorService;
