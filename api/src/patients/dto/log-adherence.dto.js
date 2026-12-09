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
exports.LogAdherenceDto = void 0;
var class_validator_1 = require("class-validator");
var LogAdherenceDto = function () {
    var _a;
    var _medicationName_decorators;
    var _medicationName_initializers = [];
    var _medicationName_extraInitializers = [];
    var _dosage_decorators;
    var _dosage_initializers = [];
    var _dosage_extraInitializers = [];
    var _taken_decorators;
    var _taken_initializers = [];
    var _taken_extraInitializers = [];
    var _scheduledFor_decorators;
    var _scheduledFor_initializers = [];
    var _scheduledFor_extraInitializers = [];
    return _a = /** @class */ (function () {
            function LogAdherenceDto() {
                this.medicationName = __runInitializers(this, _medicationName_initializers, void 0);
                this.dosage = (__runInitializers(this, _medicationName_extraInitializers), __runInitializers(this, _dosage_initializers, void 0));
                this.taken = (__runInitializers(this, _dosage_extraInitializers), __runInitializers(this, _taken_initializers, void 0));
                this.scheduledFor = (__runInitializers(this, _taken_extraInitializers), __runInitializers(this, _scheduledFor_initializers, void 0));
                __runInitializers(this, _scheduledFor_extraInitializers);
            }
            return LogAdherenceDto;
        }()),
        (function () {
            var _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
            _medicationName_decorators = [(0, class_validator_1.IsString)()];
            _dosage_decorators = [(0, class_validator_1.IsString)()];
            _taken_decorators = [(0, class_validator_1.IsBoolean)()];
            _scheduledFor_decorators = [(0, class_validator_1.IsDateString)()];
            __esDecorate(null, null, _medicationName_decorators, { kind: "field", name: "medicationName", static: false, private: false, access: { has: function (obj) { return "medicationName" in obj; }, get: function (obj) { return obj.medicationName; }, set: function (obj, value) { obj.medicationName = value; } }, metadata: _metadata }, _medicationName_initializers, _medicationName_extraInitializers);
            __esDecorate(null, null, _dosage_decorators, { kind: "field", name: "dosage", static: false, private: false, access: { has: function (obj) { return "dosage" in obj; }, get: function (obj) { return obj.dosage; }, set: function (obj, value) { obj.dosage = value; } }, metadata: _metadata }, _dosage_initializers, _dosage_extraInitializers);
            __esDecorate(null, null, _taken_decorators, { kind: "field", name: "taken", static: false, private: false, access: { has: function (obj) { return "taken" in obj; }, get: function (obj) { return obj.taken; }, set: function (obj, value) { obj.taken = value; } }, metadata: _metadata }, _taken_initializers, _taken_extraInitializers);
            __esDecorate(null, null, _scheduledFor_decorators, { kind: "field", name: "scheduledFor", static: false, private: false, access: { has: function (obj) { return "scheduledFor" in obj; }, get: function (obj) { return obj.scheduledFor; }, set: function (obj, value) { obj.scheduledFor = value; } }, metadata: _metadata }, _scheduledFor_initializers, _scheduledFor_extraInitializers);
            if (_metadata) Object.defineProperty(_a, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        })(),
        _a;
}();
exports.LogAdherenceDto = LogAdherenceDto;
