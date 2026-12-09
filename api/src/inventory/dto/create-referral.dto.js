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
exports.CreateReferralDto = void 0;
var class_validator_1 = require("class-validator");
var CreateReferralDto = function () {
    var _a;
    var _patientId_decorators;
    var _patientId_initializers = [];
    var _patientId_extraInitializers = [];
    var _fromClinicId_decorators;
    var _fromClinicId_initializers = [];
    var _fromClinicId_extraInitializers = [];
    var _toClinicId_decorators;
    var _toClinicId_initializers = [];
    var _toClinicId_extraInitializers = [];
    var _drugName_decorators;
    var _drugName_initializers = [];
    var _drugName_extraInitializers = [];
    var _reason_decorators;
    var _reason_initializers = [];
    var _reason_extraInitializers = [];
    return _a = /** @class */ (function () {
            function CreateReferralDto() {
                this.patientId = __runInitializers(this, _patientId_initializers, void 0);
                this.fromClinicId = (__runInitializers(this, _patientId_extraInitializers), __runInitializers(this, _fromClinicId_initializers, void 0));
                this.toClinicId = (__runInitializers(this, _fromClinicId_extraInitializers), __runInitializers(this, _toClinicId_initializers, void 0));
                this.drugName = (__runInitializers(this, _toClinicId_extraInitializers), __runInitializers(this, _drugName_initializers, void 0));
                this.reason = (__runInitializers(this, _drugName_extraInitializers), __runInitializers(this, _reason_initializers, void 0));
                __runInitializers(this, _reason_extraInitializers);
            }
            return CreateReferralDto;
        }()),
        (function () {
            var _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
            _patientId_decorators = [(0, class_validator_1.IsString)()];
            _fromClinicId_decorators = [(0, class_validator_1.IsString)()];
            _toClinicId_decorators = [(0, class_validator_1.IsString)()];
            _drugName_decorators = [(0, class_validator_1.IsString)()];
            _reason_decorators = [(0, class_validator_1.IsOptional)(), (0, class_validator_1.IsString)()];
            __esDecorate(null, null, _patientId_decorators, { kind: "field", name: "patientId", static: false, private: false, access: { has: function (obj) { return "patientId" in obj; }, get: function (obj) { return obj.patientId; }, set: function (obj, value) { obj.patientId = value; } }, metadata: _metadata }, _patientId_initializers, _patientId_extraInitializers);
            __esDecorate(null, null, _fromClinicId_decorators, { kind: "field", name: "fromClinicId", static: false, private: false, access: { has: function (obj) { return "fromClinicId" in obj; }, get: function (obj) { return obj.fromClinicId; }, set: function (obj, value) { obj.fromClinicId = value; } }, metadata: _metadata }, _fromClinicId_initializers, _fromClinicId_extraInitializers);
            __esDecorate(null, null, _toClinicId_decorators, { kind: "field", name: "toClinicId", static: false, private: false, access: { has: function (obj) { return "toClinicId" in obj; }, get: function (obj) { return obj.toClinicId; }, set: function (obj, value) { obj.toClinicId = value; } }, metadata: _metadata }, _toClinicId_initializers, _toClinicId_extraInitializers);
            __esDecorate(null, null, _drugName_decorators, { kind: "field", name: "drugName", static: false, private: false, access: { has: function (obj) { return "drugName" in obj; }, get: function (obj) { return obj.drugName; }, set: function (obj, value) { obj.drugName = value; } }, metadata: _metadata }, _drugName_initializers, _drugName_extraInitializers);
            __esDecorate(null, null, _reason_decorators, { kind: "field", name: "reason", static: false, private: false, access: { has: function (obj) { return "reason" in obj; }, get: function (obj) { return obj.reason; }, set: function (obj, value) { obj.reason = value; } }, metadata: _metadata }, _reason_initializers, _reason_extraInitializers);
            if (_metadata) Object.defineProperty(_a, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        })(),
        _a;
}();
exports.CreateReferralDto = CreateReferralDto;
