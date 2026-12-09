"use strict";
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
Object.defineProperty(exports, "__esModule", { value: true });
var client_1 = require("@prisma/client");
var bcrypt = require("bcrypt");
var prisma = new client_1.PrismaClient();
function main() {
    return __awaiter(this, void 0, void 0, function () {
        var pregnantCategory, nursingCategory, infantsCategory, jujaClinic, thikaClinic, ruiruClinic, adminHash, clinicianHash, chwHash, now, daysFromNow, seedPatients, existingPatientCount, _i, seedPatients_1, p, created, stockEntries, _a, stockEntries_1, item;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    console.log('Seeding Afya-Trace database...');
                    return [4 /*yield*/, prisma.clientCategory.upsert({
                            where: { name: 'Pregnant mothers' },
                            update: {},
                            create: {
                                name: 'Pregnant mothers',
                                description: 'Expectant mothers enrolled in Antenatal Care (ANC) and maternal immunization tracking.',
                            },
                        })];
                case 1:
                    pregnantCategory = _b.sent();
                    return [4 /*yield*/, prisma.clientCategory.upsert({
                            where: { name: 'Nursing mothers' },
                            update: {},
                            create: {
                                name: 'Nursing mothers',
                                description: 'Postnatal and lactating mothers receiving PNC follow-ups, nutrition, and medication adherence support.',
                            },
                        })];
                case 2:
                    nursingCategory = _b.sent();
                    return [4 /*yield*/, prisma.clientCategory.upsert({
                            where: { name: 'Infants' },
                            update: {},
                            create: {
                                name: 'Infants',
                                description: 'Newborns and children under 5 tracked under the KEPI childhood immunization schedule.',
                            },
                        })];
                case 3:
                    infantsCategory = _b.sent();
                    return [4 /*yield*/, prisma.clinic.upsert({
                            where: { id: 'clinic-juja-health-center' },
                            update: {},
                            create: {
                                id: 'clinic-juja-health-center',
                                name: 'Juja Health Centre',
                                subCounty: 'Juja',
                                latitude: -1.1006,
                                longitude: 37.0144,
                            },
                        })];
                case 4:
                    jujaClinic = _b.sent();
                    return [4 /*yield*/, prisma.clinic.upsert({
                            where: { id: 'clinic-thika-level-5' },
                            update: {},
                            create: {
                                id: 'clinic-thika-level-5',
                                name: 'Thika Level 5 Hospital',
                                subCounty: 'Thika Town',
                                latitude: -1.0332,
                                longitude: 37.0693,
                            },
                        })];
                case 5:
                    thikaClinic = _b.sent();
                    return [4 /*yield*/, prisma.clinic.upsert({
                            where: { id: 'clinic-ruiru-subcounty' },
                            update: {},
                            create: {
                                id: 'clinic-ruiru-subcounty',
                                name: 'Ruiru Sub-County Hospital',
                                subCounty: 'Ruiru',
                                latitude: -1.1458,
                                longitude: 36.9612,
                            },
                        })];
                case 6:
                    ruiruClinic = _b.sent();
                    return [4 /*yield*/, bcrypt.hash('AfyaAdmin123!', 10)];
                case 7:
                    adminHash = _b.sent();
                    return [4 /*yield*/, bcrypt.hash('AfyaClinician123!', 10)];
                case 8:
                    clinicianHash = _b.sent();
                    return [4 /*yield*/, bcrypt.hash('AfyaChw123!', 10)];
                case 9:
                    chwHash = _b.sent();
                    return [4 /*yield*/, prisma.user.upsert({
                            where: { email: 'admin@afyatrace.org' },
                            update: {},
                            create: {
                                email: 'admin@afyatrace.org',
                                fullName: 'Dr. Grace Wanjiku',
                                passwordHash: adminHash,
                                role: client_1.Role.ADMIN,
                                clinicId: jujaClinic.id,
                            },
                        })];
                case 10:
                    _b.sent();
                    return [4 /*yield*/, prisma.user.upsert({
                            where: { email: 'clinician@jujahealth.org' },
                            update: {},
                            create: {
                                email: 'clinician@jujahealth.org',
                                fullName: 'Nurse Samuel Kamau',
                                passwordHash: clinicianHash,
                                role: client_1.Role.CLINICIAN,
                                clinicId: jujaClinic.id,
                            },
                        })];
                case 11:
                    _b.sent();
                    return [4 /*yield*/, prisma.user.upsert({
                            where: { email: 'chw@thikahealth.org' },
                            update: {},
                            create: {
                                email: 'chw@thikahealth.org',
                                fullName: 'Beatrice Njeri',
                                passwordHash: chwHash,
                                role: client_1.Role.CHW,
                                clinicId: thikaClinic.id,
                            },
                        })];
                case 12:
                    _b.sent();
                    now = new Date();
                    daysFromNow = function (days) { return new Date(now.getTime() + days * 24 * 60 * 60 * 1000); };
                    seedPatients = [
                        // Pregnant mothers (4)
                        {
                            fullName: 'Mary Wambui',
                            phoneNumber: '+254712345001',
                            dateOfBirth: new Date('1996-04-12'),
                            patientType: client_1.PatientType.MATERNAL,
                            expectedDeliveryDate: daysFromNow(95),
                            categoryId: pregnantCategory.id,
                            clinicId: jujaClinic.id,
                        },
                        {
                            fullName: 'Faith Muthoni',
                            phoneNumber: '+254712345002',
                            dateOfBirth: new Date('1998-09-21'),
                            patientType: client_1.PatientType.MATERNAL,
                            expectedDeliveryDate: daysFromNow(45),
                            categoryId: pregnantCategory.id,
                            clinicId: jujaClinic.id,
                        },
                        {
                            fullName: 'Esther Achieng',
                            phoneNumber: '+254712345003',
                            dateOfBirth: new Date('1994-02-05'),
                            patientType: client_1.PatientType.MATERNAL,
                            expectedDeliveryDate: daysFromNow(140),
                            categoryId: pregnantCategory.id,
                            clinicId: thikaClinic.id,
                        },
                        {
                            fullName: 'Amina Hassan',
                            phoneNumber: '+254712345004',
                            dateOfBirth: new Date('1999-11-18'),
                            patientType: client_1.PatientType.MATERNAL,
                            expectedDeliveryDate: daysFromNow(60),
                            categoryId: pregnantCategory.id,
                            clinicId: ruiruClinic.id,
                        },
                        // Nursing mothers (4)
                        {
                            fullName: 'Mercy Chebet',
                            phoneNumber: '+254712345005',
                            dateOfBirth: new Date('1995-07-08'),
                            patientType: client_1.PatientType.MATERNAL,
                            expectedDeliveryDate: null,
                            categoryId: nursingCategory.id,
                            clinicId: jujaClinic.id,
                        },
                        {
                            fullName: 'Lucy Nyambura',
                            phoneNumber: '+254712345006',
                            dateOfBirth: new Date('1993-01-30'),
                            patientType: client_1.PatientType.MATERNAL,
                            expectedDeliveryDate: null,
                            categoryId: nursingCategory.id,
                            clinicId: thikaClinic.id,
                        },
                        {
                            fullName: 'Caroline Mwende',
                            phoneNumber: '+254712345007',
                            dateOfBirth: new Date('1997-06-14'),
                            patientType: client_1.PatientType.MATERNAL,
                            expectedDeliveryDate: null,
                            categoryId: nursingCategory.id,
                            clinicId: ruiruClinic.id,
                        },
                        {
                            fullName: 'Joyce Akinyi',
                            phoneNumber: '+254712345008',
                            dateOfBirth: new Date('1992-10-03'),
                            patientType: client_1.PatientType.MATERNAL,
                            expectedDeliveryDate: null,
                            categoryId: nursingCategory.id,
                            clinicId: jujaClinic.id,
                        },
                        // Infants (4)
                        {
                            fullName: 'Baby Liam Mwangi',
                            phoneNumber: '+254712345005',
                            dateOfBirth: daysFromNow(-42),
                            patientType: client_1.PatientType.INFANT,
                            expectedDeliveryDate: null,
                            categoryId: infantsCategory.id,
                            clinicId: jujaClinic.id,
                        },
                        {
                            fullName: 'Baby Zara Wanjiru',
                            phoneNumber: '+254712345006',
                            dateOfBirth: daysFromNow(-70),
                            patientType: client_1.PatientType.INFANT,
                            expectedDeliveryDate: null,
                            categoryId: infantsCategory.id,
                            clinicId: thikaClinic.id,
                        },
                        {
                            fullName: 'Baby Ethan Mutua',
                            phoneNumber: '+254712345007',
                            dateOfBirth: daysFromNow(-100),
                            patientType: client_1.PatientType.INFANT,
                            expectedDeliveryDate: null,
                            categoryId: infantsCategory.id,
                            clinicId: ruiruClinic.id,
                        },
                        {
                            fullName: 'Baby Neema Odhiambo',
                            phoneNumber: '+254712345008',
                            dateOfBirth: daysFromNow(-270),
                            patientType: client_1.PatientType.INFANT,
                            expectedDeliveryDate: null,
                            categoryId: infantsCategory.id,
                            clinicId: jujaClinic.id,
                        },
                    ];
                    return [4 /*yield*/, prisma.patient.count()];
                case 13:
                    existingPatientCount = _b.sent();
                    if (!(existingPatientCount === 0)) return [3 /*break*/, 24];
                    _i = 0, seedPatients_1 = seedPatients;
                    _b.label = 14;
                case 14:
                    if (!(_i < seedPatients_1.length)) return [3 /*break*/, 24];
                    p = seedPatients_1[_i];
                    return [4 /*yield*/, prisma.patient.create({ data: p })];
                case 15:
                    created = _b.sent();
                    if (!(p.categoryId === pregnantCategory.id)) return [3 /*break*/, 17];
                    return [4 /*yield*/, prisma.appointment.createMany({
                            data: [
                                {
                                    patientId: created.id,
                                    title: 'ANC Visit 1 & Iron/Folate',
                                    scheduledDate: daysFromNow(-20),
                                    status: client_1.AppointmentStatus.COMPLETED,
                                    reminderSent: true,
                                },
                                {
                                    patientId: created.id,
                                    title: 'ANC Visit 2 & Tetanus Toxoid (TT2)',
                                    scheduledDate: daysFromNow(1),
                                    status: client_1.AppointmentStatus.PENDING,
                                    reminderSent: false,
                                },
                            ],
                        })];
                case 16:
                    _b.sent();
                    return [3 /*break*/, 21];
                case 17:
                    if (!(p.categoryId === nursingCategory.id)) return [3 /*break*/, 19];
                    return [4 /*yield*/, prisma.appointment.createMany({
                            data: [
                                {
                                    patientId: created.id,
                                    title: 'PNC 2-Week Checkup',
                                    scheduledDate: daysFromNow(-14),
                                    status: client_1.AppointmentStatus.COMPLETED,
                                    reminderSent: true,
                                },
                                {
                                    patientId: created.id,
                                    title: 'PNC 6-Week Review & Vitamin A',
                                    scheduledDate: daysFromNow(2),
                                    status: client_1.AppointmentStatus.PENDING,
                                    reminderSent: false,
                                },
                            ],
                        })];
                case 18:
                    _b.sent();
                    return [3 /*break*/, 21];
                case 19: return [4 /*yield*/, prisma.appointment.createMany({
                        data: [
                            {
                                patientId: created.id,
                                title: 'BCG Vaccine & Birth Polio (OPV 0)',
                                scheduledDate: daysFromNow(-30),
                                status: client_1.AppointmentStatus.COMPLETED,
                                reminderSent: true,
                            },
                            {
                                patientId: created.id,
                                title: 'Pentavalent 1 & PCV-10 Dose 1',
                                scheduledDate: daysFromNow(1),
                                status: client_1.AppointmentStatus.PENDING,
                                reminderSent: false,
                            },
                        ],
                    })];
                case 20:
                    _b.sent();
                    _b.label = 21;
                case 21: 
                // Create sample medication adherence log
                return [4 /*yield*/, prisma.medicationAdherence.create({
                        data: {
                            patientId: created.id,
                            medicationName: p.patientType === client_1.PatientType.INFANT ? 'Vitamin A Drops' : 'Iron & Folic Acid (IFAS)',
                            dosage: p.patientType === client_1.PatientType.INFANT ? '100,000 IU' : '60mg / 400mcg daily',
                            taken: true,
                            scheduledFor: daysFromNow(-1),
                        },
                    })];
                case 22:
                    // Create sample medication adherence log
                    _b.sent();
                    _b.label = 23;
                case 23:
                    _i++;
                    return [3 /*break*/, 14];
                case 24:
                    stockEntries = [
                        { clinicId: jujaClinic.id, drugName: 'BCG Vaccine', quantity: 0, unit: 'vials', lowStockThreshold: 15 },
                        { clinicId: jujaClinic.id, drugName: 'Pentavalent Vaccine', quantity: 45, unit: 'vials', lowStockThreshold: 20 },
                        { clinicId: jujaClinic.id, drugName: 'Artemether-Lumefantrine (AL)', quantity: 8, unit: 'packs', lowStockThreshold: 25 },
                        { clinicId: jujaClinic.id, drugName: 'Iron & Folic Acid (IFAS)', quantity: 300, unit: 'tablets', lowStockThreshold: 100 },
                        { clinicId: thikaClinic.id, drugName: 'BCG Vaccine', quantity: 120, unit: 'vials', lowStockThreshold: 25 },
                        { clinicId: thikaClinic.id, drugName: 'Artemether-Lumefantrine (AL)', quantity: 180, unit: 'packs', lowStockThreshold: 30 },
                        { clinicId: thikaClinic.id, drugName: 'Insulin (Regular)', quantity: 40, unit: 'vials', lowStockThreshold: 15 },
                        { clinicId: ruiruClinic.id, drugName: 'BCG Vaccine', quantity: 65, unit: 'vials', lowStockThreshold: 20 },
                        { clinicId: ruiruClinic.id, drugName: 'Measles-Rubella Vaccine', quantity: 5, unit: 'vials', lowStockThreshold: 15 },
                        { clinicId: ruiruClinic.id, drugName: 'Oxytocin 10 IU', quantity: 55, unit: 'ampoules', lowStockThreshold: 20 },
                    ];
                    _a = 0, stockEntries_1 = stockEntries;
                    _b.label = 25;
                case 25:
                    if (!(_a < stockEntries_1.length)) return [3 /*break*/, 28];
                    item = stockEntries_1[_a];
                    return [4 /*yield*/, prisma.medicationStock.upsert({
                            where: {
                                clinicId_drugName: {
                                    clinicId: item.clinicId,
                                    drugName: item.drugName,
                                },
                            },
                            update: {
                                quantity: item.quantity,
                                unit: item.unit,
                                lowStockThreshold: item.lowStockThreshold,
                            },
                            create: item,
                        })];
                case 26:
                    _b.sent();
                    _b.label = 27;
                case 27:
                    _a++;
                    return [3 /*break*/, 25];
                case 28:
                    console.log('Seed completed: 3 client categories, 3 clinics, 3 staff users, 12 patients, and medication stock.');
                    return [2 /*return*/];
            }
        });
    });
}
main()
    .catch(function (e) {
    console.error('Seed failed:', e);
    process.exit(1);
})
    .finally(function () { return __awaiter(void 0, void 0, void 0, function () {
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, prisma.$disconnect()];
            case 1:
                _a.sent();
                return [2 /*return*/];
        }
    });
}); });
