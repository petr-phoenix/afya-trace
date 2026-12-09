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
exports.UpsertStockDto = void 0;
var class_validator_1 = require("class-validator");
var UpsertStockDto = function () {
    var _a;
    var _clinicId_decorators;
    var _clinicId_initializers = [];
    var _clinicId_extraInitializers = [];
    var _drugName_decorators;
    var _drugName_initializers = [];
    var _drugName_extraInitializers = [];
    var _quantity_decorators;
    var _quantity_initializers = [];
    var _quantity_extraInitializers = [];
    var _unit_decorators;
    var _unit_initializers = [];
    var _unit_extraInitializers = [];
    var _lowStockThreshold_decorators;
    var _lowStockThreshold_initializers = [];
    var _lowStockThreshold_extraInitializers = [];
    return _a = /** @class */ (function () {
            function UpsertStockDto() {
                this.clinicId = __runInitializers(this, _clinicId_initializers, void 0);
                this.drugName = (__runInitializers(this, _clinicId_extraInitializers), __runInitializers(this, _drugName_initializers, void 0));
                this.quantity = (__runInitializers(this, _drugName_extraInitializers), __runInitializers(this, _quantity_initializers, void 0));
                this.unit = (__runInitializers(this, _quantity_extraInitializers), __runInitializers(this, _unit_initializers, void 0));
                this.lowStockThreshold = (__runInitializers(this, _unit_extraInitializers), __runInitializers(this, _lowStockThreshold_initializers, void 0));
                __runInitializers(this, _lowStockThreshold_extraInitializers);
            }
            return UpsertStockDto;
        }()),
        (function () {
            var _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
            _clinicId_decorators = [(0, class_validator_1.IsString)()];
            _drugName_decorators = [(0, class_validator_1.IsString)()];
            _quantity_decorators = [(0, class_validator_1.IsInt)(), (0, class_validator_1.Min)(0)];
            _unit_decorators = [(0, class_validator_1.IsString)()];
            _lowStockThreshold_decorators = [(0, class_validator_1.IsOptional)(), (0, class_validator_1.IsInt)(), (0, class_validator_1.Min)(0)];
            __esDecorate(null, null, _clinicId_decorators, { kind: "field", name: "clinicId", static: false, private: false, access: { has: function (obj) { return "clinicId" in obj; }, get: function (obj) { return obj.clinicId; }, set: function (obj, value) { obj.clinicId = value; } }, metadata: _metadata }, _clinicId_initializers, _clinicId_extraInitializers);
            __esDecorate(null, null, _drugName_decorators, { kind: "field", name: "drugName", static: false, private: false, access: { has: function (obj) { return "drugName" in obj; }, get: function (obj) { return obj.drugName; }, set: function (obj, value) { obj.drugName = value; } }, metadata: _metadata }, _drugName_initializers, _drugName_extraInitializers);
            __esDecorate(null, null, _quantity_decorators, { kind: "field", name: "quantity", static: false, private: false, access: { has: function (obj) { return "quantity" in obj; }, get: function (obj) { return obj.quantity; }, set: function (obj, value) { obj.quantity = value; } }, metadata: _metadata }, _quantity_initializers, _quantity_extraInitializers);
            __esDecorate(null, null, _unit_decorators, { kind: "field", name: "unit", static: false, private: false, access: { has: function (obj) { return "unit" in obj; }, get: function (obj) { return obj.unit; }, set: function (obj, value) { obj.unit = value; } }, metadata: _metadata }, _unit_initializers, _unit_extraInitializers);
            __esDecorate(null, null, _lowStockThreshold_decorators, { kind: "field", name: "lowStockThreshold", static: false, private: false, access: { has: function (obj) { return "lowStockThreshold" in obj; }, get: function (obj) { return obj.lowStockThreshold; }, set: function (obj, value) { obj.lowStockThreshold = value; } }, metadata: _metadata }, _lowStockThreshold_initializers, _lowStockThreshold_extraInitializers);
            if (_metadata) Object.defineProperty(_a, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        })(),
        _a;
}();
exports.UpsertStockDto = UpsertStockDto;
