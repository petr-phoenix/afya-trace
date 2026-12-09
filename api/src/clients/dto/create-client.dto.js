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
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateClientDto = void 0;
var class_validator_1 = require("class-validator");
var client_1 = require("@prisma/client");
var CreateClientDto = function () {
    var _a;
    var _fullName_decorators;
    var _fullName_initializers = [];
    var _fullName_extraInitializers = [];
    var _phoneNumber_decorators;
    var _phoneNumber_initializers = [];
    var _phoneNumber_extraInitializers = [];
    var _dateOfBirth_decorators;
    var _dateOfBirth_initializers = [];
    var _dateOfBirth_extraInitializers = [];
    var _patientType_decorators;
    var _patientType_initializers = [];
    var _patientType_extraInitializers = [];
    var _expectedDeliveryDate_decorators;
    var _expectedDeliveryDate_initializers = [];
    var _expectedDeliveryDate_extraInitializers = [];
    var _categoryId_decorators;
    var _categoryId_initializers = [];
    var _categoryId_extraInitializers = [];
    var _clinicId_decorators;
    var _clinicId_initializers = [];
    var _clinicId_extraInitializers = [];
    return _a = /** @class */ (function () {
            function CreateClientDto() {
                this.fullName = __runInitializers(this, _fullName_initializers, void 0);
                this.phoneNumber = (__runInitializers(this, _fullName_extraInitializers), __runInitializers(this, _phoneNumber_initializers, void 0));
                this.dateOfBirth = (__runInitializers(this, _phoneNumber_extraInitializers), __runInitializers(this, _dateOfBirth_initializers, void 0));
                this.patientType = (__runInitializers(this, _dateOfBirth_extraInitializers), __runInitializers(this, _patientType_initializers, void 0));
                this.expectedDeliveryDate = (__runInitializers(this, _patientType_extraInitializers), __runInitializers(this, _expectedDeliveryDate_initializers, void 0));
                this.categoryId = (__runInitializers(this, _expectedDeliveryDate_extraInitializers), __runInitializers(this, _categoryId_initializers, void 0));
                this.clinicId = (__runInitializers(this, _categoryId_extraInitializers), __runInitializers(this, _clinicId_initializers, void 0));
                __runInitializers(this, _clinicId_extraInitializers);
            }
            return CreateClientDto;
        }()),
        (function () {
            var _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
            _fullName_decorators = [(0, class_validator_1.IsString)(), (0, class_validator_1.IsNotEmpty)(), (0, class_validator_1.MinLength)(2), (0, class_validator_1.MaxLength)(120)];
            _phoneNumber_decorators = [(0, class_validator_1.IsString)(), (0, class_validator_1.IsNotEmpty)(), (0, class_validator_1.Matches)(/^\+?[0-9]{10,15}$/, {
                    message: 'phoneNumber must be a valid phone number (e.g. +254712345678)',
                })];
            _dateOfBirth_decorators = [(0, class_validator_1.IsDateString)(), (0, class_validator_1.IsNotEmpty)()];
            _patientType_decorators = [(0, class_validator_1.IsEnum)(client_1.PatientType)];
            _expectedDeliveryDate_decorators = [(0, class_validator_1.IsOptional)(), (0, class_validator_1.IsDateString)()];
            _categoryId_decorators = [(0, class_validator_1.IsString)(), (0, class_validator_1.IsNotEmpty)()];
            _clinicId_decorators = [(0, class_validator_1.IsOptional)(), (0, class_validator_1.IsString)(), (0, class_validator_1.IsNotEmpty)()];
            __esDecorate(null, null, _fullName_decorators, { kind: "field", name: "fullName", static: false, private: false, access: { has: function (obj) { return "fullName" in obj; }, get: function (obj) { return obj.fullName; }, set: function (obj, value) { obj.fullName = value; } }, metadata: _metadata }, _fullName_initializers, _fullName_extraInitializers);
            __esDecorate(null, null, _phoneNumber_decorators, { kind: "field", name: "phoneNumber", static: false, private: false, access: { has: function (obj) { return "phoneNumber" in obj; }, get: function (obj) { return obj.phoneNumber; }, set: function (obj, value) { obj.phoneNumber = value; } }, metadata: _metadata }, _phoneNumber_initializers, _phoneNumber_extraInitializers);
            __esDecorate(null, null, _dateOfBirth_decorators, { kind: "field", name: "dateOfBirth", static: false, private: false, access: { has: function (obj) { return "dateOfBirth" in obj; }, get: function (obj) { return obj.dateOfBirth; }, set: function (obj, value) { obj.dateOfBirth = value; } }, metadata: _metadata }, _dateOfBirth_initializers, _dateOfBirth_extraInitializers);
            __esDecorate(null, null, _patientType_decorators, { kind: "field", name: "patientType", static: false, private: false, access: { has: function (obj) { return "patientType" in obj; }, get: function (obj) { return obj.patientType; }, set: function (obj, value) { obj.patientType = value; } }, metadata: _metadata }, _patientType_initializers, _patientType_extraInitializers);
            __esDecorate(null, null, _expectedDeliveryDate_decorators, { kind: "field", name: "expectedDeliveryDate", static: false, private: false, access: { has: function (obj) { return "expectedDeliveryDate" in obj; }, get: function (obj) { return obj.expectedDeliveryDate; }, set: function (obj, value) { obj.expectedDeliveryDate = value; } }, metadata: _metadata }, _expectedDeliveryDate_initializers, _expectedDeliveryDate_extraInitializers);
            __esDecorate(null, null, _categoryId_decorators, { kind: "field", name: "categoryId", static: false, private: false, access: { has: function (obj) { return "categoryId" in obj; }, get: function (obj) { return obj.categoryId; }, set: function (obj, value) { obj.categoryId = value; } }, metadata: _metadata }, _categoryId_initializers, _categoryId_extraInitializers);
            __esDecorate(null, null, _clinicId_decorators, { kind: "field", name: "clinicId", static: false, private: false, access: { has: function (obj) { return "clinicId" in obj; }, get: function (obj) { return obj.clinicId; }, set: function (obj, value) { obj.clinicId = value; } }, metadata: _metadata }, _clinicId_initializers, _clinicId_extraInitializers);
            if (_metadata) Object.defineProperty(_a, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        })(),
        _a;
}();
exports.CreateClientDto = CreateClientDto;
