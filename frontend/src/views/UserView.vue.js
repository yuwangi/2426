"use strict";
/// <reference types="../../node_modules/.vue-global-types/vue_3.5_0_0_0.d.ts" />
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
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
var vue_1 = require("vue");
var axios_1 = require("axios");
var usetoast_1 = require("primevue/usetoast");
var useconfirm_1 = require("primevue/useconfirm");
// 引入组件
var datatable_1 = require("primevue/datatable");
var column_1 = require("primevue/column");
var button_1 = require("primevue/button");
var dialog_1 = require("primevue/dialog");
var inputtext_1 = require("primevue/inputtext");
var dropdown_1 = require("primevue/dropdown");
var tag_1 = require("primevue/tag");
var avatar_1 = require("primevue/avatar");
var API_BASE = 'http://localhost:8426/api';
var toast = (0, usetoast_1.useToast)();
var confirm = (0, useconfirm_1.useConfirm)();
var users = (0, vue_1.ref)([]);
var loading = (0, vue_1.ref)(true);
var userDialog = (0, vue_1.ref)(false);
var user = (0, vue_1.ref)({ name: '', email: '', role: 'User' });
var submitted = (0, vue_1.ref)(false);
var saving = (0, vue_1.ref)(false);
var roleOptions = [
    { label: '管理员 (Admin)', value: 'Admin' },
    { label: '普通用户 (User)', value: 'User' },
    { label: '编辑人员 (Editor)', value: 'Editor' },
    { label: '机器人 (Bot)', value: 'Bot' }
];
var getRoleSeverity = function (role) {
    switch (role) {
        case 'Admin': return 'danger';
        case 'Editor': return 'warning';
        case 'Bot': return 'info';
        default: return 'success';
    }
};
var isValidEmail = function (email) {
    var re = /\S+@\S+\.\S+/;
    return re.test(email);
};
var fetchUsers = function () { return __awaiter(void 0, void 0, void 0, function () {
    var res, error_1;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                loading.value = true;
                _a.label = 1;
            case 1:
                _a.trys.push([1, 3, 4, 5]);
                return [4 /*yield*/, axios_1.default.get("".concat(API_BASE, "/user"))];
            case 2:
                res = _a.sent();
                users.value = res.data.data;
                return [3 /*break*/, 5];
            case 3:
                error_1 = _a.sent();
                toast.add({ severity: 'error', summary: '加载失败', detail: '无法获取用户数据，请检查网络连接', life: 3000 });
                return [3 /*break*/, 5];
            case 4:
                loading.value = false;
                return [7 /*endfinally*/];
            case 5: return [2 /*return*/];
        }
    });
}); };
var openNew = function () {
    user.value = { name: '', email: '', role: 'User' };
    submitted.value = false;
    userDialog.value = true;
};
var hideDialog = function () {
    userDialog.value = false;
    submitted.value = false;
};
var saveUser = function () { return __awaiter(void 0, void 0, void 0, function () {
    var error_2;
    var _a, _b;
    return __generator(this, function (_c) {
        switch (_c.label) {
            case 0:
                submitted.value = true;
                if (!(user.value.name && user.value.name.length >= 2 && isValidEmail(user.value.email))) return [3 /*break*/, 5];
                saving.value = true;
                _c.label = 1;
            case 1:
                _c.trys.push([1, 3, 4, 5]);
                return [4 /*yield*/, axios_1.default.post("".concat(API_BASE, "/user"), user.value)];
            case 2:
                _c.sent();
                toast.add({ severity: 'success', summary: '创建成功', detail: "\u65B0\u589E\u7528\u6237 ".concat(user.value.name, " \u6210\u529F"), life: 3000 });
                userDialog.value = false;
                fetchUsers();
                return [3 /*break*/, 5];
            case 3:
                error_2 = _c.sent();
                toast.add({
                    severity: 'error',
                    summary: '创建失败',
                    detail: ((_b = (_a = error_2.response) === null || _a === void 0 ? void 0 : _a.data) === null || _b === void 0 ? void 0 : _b.error) || '服务器发生了未知错误',
                    life: 4000
                });
                return [3 /*break*/, 5];
            case 4:
                saving.value = false;
                return [7 /*endfinally*/];
            case 5: return [2 /*return*/];
        }
    });
}); };
var confirmDeleteUser = function (prod) {
    confirm.require({
        message: "\u60A8\u786E\u5B9A\u8981\u5F7B\u5E95\u5220\u9664\u7528\u6237 \"".concat(prod.name, "\" \u5417\uFF1F\u6B64\u64CD\u4F5C\u65E0\u6CD5\u64A4\u9500\u3002"),
        header: '危险操作确认',
        icon: 'pi pi-exclamation-triangle',
        acceptClass: 'p-button-danger',
        acceptLabel: '确定删除',
        rejectLabel: '取消',
        accept: function () { return __awaiter(void 0, void 0, void 0, function () {
            var error_3;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, axios_1.default.delete("".concat(API_BASE, "/user/").concat(prod.id))];
                    case 1:
                        _a.sent();
                        toast.add({ severity: 'success', summary: '成功', detail: '该用户已被永久删除', life: 3000 });
                        fetchUsers();
                        return [3 /*break*/, 3];
                    case 2:
                        error_3 = _a.sent();
                        toast.add({ severity: 'error', summary: '错误', detail: '删除过程中发生了异常', life: 3000 });
                        return [3 /*break*/, 3];
                    case 3: return [2 /*return*/];
                }
            });
        }); }
    });
};
(0, vue_1.onMounted)(function () {
    fetchUsers();
});
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
var __VLS_ctx = {};
var __VLS_components;
var __VLS_directives;
/** @type {__VLS_StyleScopedClasses['header-titles']} */ ;
/** @type {__VLS_StyleScopedClasses['shadow-button']} */ ;
/** @type {__VLS_StyleScopedClasses['modern-action']} */ ;
/** @type {__VLS_StyleScopedClasses['modern-action']} */ ;
/** @type {__VLS_StyleScopedClasses['modern-dialog']} */ ;
/** @type {__VLS_StyleScopedClasses['modern-dialog']} */ ;
// CSS variable injection 
// CSS variable injection end 
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)(__assign({ class: "page-container" }));
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)(__assign({ class: "page-header" }));
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)(__assign({ class: "header-titles" }));
__VLS_asFunctionalElement(__VLS_intrinsicElements.h1, __VLS_intrinsicElements.h1)(__assign({ class: "page-title" }));
__VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)(__assign({ class: "page-subtitle" }));
var __VLS_0 = {}.Button;
/** @type {[typeof __VLS_components.Button, ]} */ ;
// @ts-ignore
var __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0(__assign(__assign({ 'onClick': {} }, { label: "新增用户", icon: "pi pi-plus" }), { class: "p-button-primary p-button-rounded shadow-button" })));
var __VLS_2 = __VLS_1.apply(void 0, __spreadArray([__assign(__assign({ 'onClick': {} }, { label: "新增用户", icon: "pi pi-plus" }), { class: "p-button-primary p-button-rounded shadow-button" })], __VLS_functionalComponentArgsRest(__VLS_1), false));
var __VLS_4;
var __VLS_5;
var __VLS_6;
var __VLS_7 = {
    onClick: (__VLS_ctx.openNew)
};
var __VLS_3;
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)(__assign({ class: "card-container" }));
var __VLS_8 = {}.DataTable;
/** @type {[typeof __VLS_components.DataTable, typeof __VLS_components.DataTable, ]} */ ;
// @ts-ignore
var __VLS_9 = __VLS_asFunctionalComponent(__VLS_8, new __VLS_8(__assign(__assign({ value: (__VLS_ctx.users), paginator: (true), rows: (10), dataKey: "id", loading: (__VLS_ctx.loading), responsiveLayout: "scroll" }, { class: "modern-table" }), { stripedRows: true })));
var __VLS_10 = __VLS_9.apply(void 0, __spreadArray([__assign(__assign({ value: (__VLS_ctx.users), paginator: (true), rows: (10), dataKey: "id", loading: (__VLS_ctx.loading), responsiveLayout: "scroll" }, { class: "modern-table" }), { stripedRows: true })], __VLS_functionalComponentArgsRest(__VLS_9), false));
__VLS_11.slots.default;
{
    var __VLS_thisSlot = __VLS_11.slots.empty;
}
{
    var __VLS_thisSlot = __VLS_11.slots.loading;
}
var __VLS_12 = {}.Column;
/** @type {[typeof __VLS_components.Column, typeof __VLS_components.Column, ]} */ ;
// @ts-ignore
var __VLS_13 = __VLS_asFunctionalComponent(__VLS_12, new __VLS_12(__assign({ field: "id", header: "编号", sortable: (true) }, { style: {} })));
var __VLS_14 = __VLS_13.apply(void 0, __spreadArray([__assign({ field: "id", header: "编号", sortable: (true) }, { style: {} })], __VLS_functionalComponentArgsRest(__VLS_13), false));
var __VLS_16 = {}.Column;
/** @type {[typeof __VLS_components.Column, typeof __VLS_components.Column, ]} */ ;
// @ts-ignore
var __VLS_17 = __VLS_asFunctionalComponent(__VLS_16, new __VLS_16(__assign({ field: "name", header: "姓名", sortable: (true) }, { style: {} })));
var __VLS_18 = __VLS_17.apply(void 0, __spreadArray([__assign({ field: "name", header: "姓名", sortable: (true) }, { style: {} })], __VLS_functionalComponentArgsRest(__VLS_17), false));
__VLS_19.slots.default;
{
    var __VLS_thisSlot = __VLS_19.slots.body;
    var slotProps = __VLS_getSlotParams(__VLS_thisSlot)[0];
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)(__assign({ class: "user-cell" }));
    var __VLS_20 = {}.Avatar;
    /** @type {[typeof __VLS_components.Avatar, ]} */ ;
    // @ts-ignore
    var __VLS_21 = __VLS_asFunctionalComponent(__VLS_20, new __VLS_20(__assign(__assign({ label: (slotProps.data.name.charAt(0)) }, { class: "mr-2" }), { size: "normal", shape: "circle" })));
    var __VLS_22 = __VLS_21.apply(void 0, __spreadArray([__assign(__assign({ label: (slotProps.data.name.charAt(0)) }, { class: "mr-2" }), { size: "normal", shape: "circle" })], __VLS_functionalComponentArgsRest(__VLS_21), false));
    __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)(__assign({ class: "user-name" }));
    (slotProps.data.name);
}
var __VLS_19;
var __VLS_24 = {}.Column;
/** @type {[typeof __VLS_components.Column, typeof __VLS_components.Column, ]} */ ;
// @ts-ignore
var __VLS_25 = __VLS_asFunctionalComponent(__VLS_24, new __VLS_24(__assign({ field: "email", header: "邮箱", sortable: (true) }, { style: {} })));
var __VLS_26 = __VLS_25.apply(void 0, __spreadArray([__assign({ field: "email", header: "邮箱", sortable: (true) }, { style: {} })], __VLS_functionalComponentArgsRest(__VLS_25), false));
var __VLS_28 = {}.Column;
/** @type {[typeof __VLS_components.Column, typeof __VLS_components.Column, ]} */ ;
// @ts-ignore
var __VLS_29 = __VLS_asFunctionalComponent(__VLS_28, new __VLS_28(__assign({ field: "role", header: "角色", sortable: (true) }, { style: {} })));
var __VLS_30 = __VLS_29.apply(void 0, __spreadArray([__assign({ field: "role", header: "角色", sortable: (true) }, { style: {} })], __VLS_functionalComponentArgsRest(__VLS_29), false));
__VLS_31.slots.default;
{
    var __VLS_thisSlot = __VLS_31.slots.body;
    var slotProps = __VLS_getSlotParams(__VLS_thisSlot)[0];
    var __VLS_32 = {}.Tag;
    /** @type {[typeof __VLS_components.Tag, ]} */ ;
    // @ts-ignore
    var __VLS_33 = __VLS_asFunctionalComponent(__VLS_32, new __VLS_32(__assign({ value: (slotProps.data.role), severity: (__VLS_ctx.getRoleSeverity(slotProps.data.role)) }, { class: "modern-tag" })));
    var __VLS_34 = __VLS_33.apply(void 0, __spreadArray([__assign({ value: (slotProps.data.role), severity: (__VLS_ctx.getRoleSeverity(slotProps.data.role)) }, { class: "modern-tag" })], __VLS_functionalComponentArgsRest(__VLS_33), false));
}
var __VLS_31;
var __VLS_36 = {}.Column;
/** @type {[typeof __VLS_components.Column, typeof __VLS_components.Column, ]} */ ;
// @ts-ignore
var __VLS_37 = __VLS_asFunctionalComponent(__VLS_36, new __VLS_36(__assign({ header: "操作" }, { style: {} })));
var __VLS_38 = __VLS_37.apply(void 0, __spreadArray([__assign({ header: "操作" }, { style: {} })], __VLS_functionalComponentArgsRest(__VLS_37), false));
__VLS_39.slots.default;
{
    var __VLS_thisSlot = __VLS_39.slots.body;
    var slotProps_1 = __VLS_getSlotParams(__VLS_thisSlot)[0];
    var __VLS_40 = {}.Button;
    /** @type {[typeof __VLS_components.Button, ]} */ ;
    // @ts-ignore
    var __VLS_41 = __VLS_asFunctionalComponent(__VLS_40, new __VLS_40(__assign(__assign({ 'onClick': {} }, { icon: "pi pi-trash" }), { class: "p-button-rounded p-button-danger p-button-text p-button-sm mr-2 modern-action" })));
    var __VLS_42 = __VLS_41.apply(void 0, __spreadArray([__assign(__assign({ 'onClick': {} }, { icon: "pi pi-trash" }), { class: "p-button-rounded p-button-danger p-button-text p-button-sm mr-2 modern-action" })], __VLS_functionalComponentArgsRest(__VLS_41), false));
    var __VLS_44 = void 0;
    var __VLS_45 = void 0;
    var __VLS_46 = void 0;
    var __VLS_47 = {
        onClick: function () {
            var _a = [];
            for (var _i = 0; _i < arguments.length; _i++) {
                _a[_i] = arguments[_i];
            }
            var $event = _a[0];
            __VLS_ctx.confirmDeleteUser(slotProps_1.data);
        }
    };
    var __VLS_43;
}
var __VLS_39;
var __VLS_11;
var __VLS_48 = {}.Dialog;
/** @type {[typeof __VLS_components.Dialog, typeof __VLS_components.Dialog, ]} */ ;
// @ts-ignore
var __VLS_49 = __VLS_asFunctionalComponent(__VLS_48, new __VLS_48(__assign(__assign(__assign({ visible: (__VLS_ctx.userDialog) }, { style: ({ width: '450px' }) }), { header: "新增用户详情", modal: (true) }), { class: "p-fluid modern-dialog" })));
var __VLS_50 = __VLS_49.apply(void 0, __spreadArray([__assign(__assign(__assign({ visible: (__VLS_ctx.userDialog) }, { style: ({ width: '450px' }) }), { header: "新增用户详情", modal: (true) }), { class: "p-fluid modern-dialog" })], __VLS_functionalComponentArgsRest(__VLS_49), false));
__VLS_51.slots.default;
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)(__assign({ class: "dialog-content" }));
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)(__assign({ class: "field" }));
__VLS_asFunctionalElement(__VLS_intrinsicElements.label, __VLS_intrinsicElements.label)(__assign({ for: "name" }, { class: "font-bold" }));
__VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)(__assign({ class: "required" }));
var __VLS_52 = {}.InputText;
/** @type {[typeof __VLS_components.InputText, ]} */ ;
// @ts-ignore
var __VLS_53 = __VLS_asFunctionalComponent(__VLS_52, new __VLS_52(__assign(__assign({ id: "name", modelValue: (__VLS_ctx.user.name), modelModifiers: { trim: true, }, required: true, autofocus: true }, { class: ({ 'p-invalid': __VLS_ctx.submitted && !__VLS_ctx.user.name }) }), { placeholder: "请输入真实的姓名" })));
var __VLS_54 = __VLS_53.apply(void 0, __spreadArray([__assign(__assign({ id: "name", modelValue: (__VLS_ctx.user.name), modelModifiers: { trim: true, }, required: true, autofocus: true }, { class: ({ 'p-invalid': __VLS_ctx.submitted && !__VLS_ctx.user.name }) }), { placeholder: "请输入真实的姓名" })], __VLS_functionalComponentArgsRest(__VLS_53), false));
if (__VLS_ctx.submitted && !__VLS_ctx.user.name) {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.small, __VLS_intrinsicElements.small)(__assign({ class: "p-error" }));
}
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)(__assign({ class: "field mt-3" }));
__VLS_asFunctionalElement(__VLS_intrinsicElements.label, __VLS_intrinsicElements.label)(__assign({ for: "email" }, { class: "font-bold" }));
__VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)(__assign({ class: "required" }));
var __VLS_56 = {}.InputText;
/** @type {[typeof __VLS_components.InputText, ]} */ ;
// @ts-ignore
var __VLS_57 = __VLS_asFunctionalComponent(__VLS_56, new __VLS_56(__assign(__assign({ id: "email", modelValue: (__VLS_ctx.user.email), modelModifiers: { trim: true, }, required: true }, { class: ({ 'p-invalid': __VLS_ctx.submitted && !__VLS_ctx.isValidEmail(__VLS_ctx.user.email) }) }), { placeholder: "example@email.com" })));
var __VLS_58 = __VLS_57.apply(void 0, __spreadArray([__assign(__assign({ id: "email", modelValue: (__VLS_ctx.user.email), modelModifiers: { trim: true, }, required: true }, { class: ({ 'p-invalid': __VLS_ctx.submitted && !__VLS_ctx.isValidEmail(__VLS_ctx.user.email) }) }), { placeholder: "example@email.com" })], __VLS_functionalComponentArgsRest(__VLS_57), false));
if (__VLS_ctx.submitted && !__VLS_ctx.isValidEmail(__VLS_ctx.user.email)) {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.small, __VLS_intrinsicElements.small)(__assign({ class: "p-error" }));
}
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)(__assign({ class: "field mt-3" }));
__VLS_asFunctionalElement(__VLS_intrinsicElements.label, __VLS_intrinsicElements.label)(__assign({ for: "role" }, { class: "font-bold" }));
var __VLS_60 = {}.Dropdown;
/** @type {[typeof __VLS_components.Dropdown, ]} */ ;
// @ts-ignore
var __VLS_61 = __VLS_asFunctionalComponent(__VLS_60, new __VLS_60({
    id: "role",
    modelValue: (__VLS_ctx.user.role),
    options: (__VLS_ctx.roleOptions),
    optionLabel: "label",
    optionValue: "value",
    placeholder: "选择角色",
}));
var __VLS_62 = __VLS_61.apply(void 0, __spreadArray([{
        id: "role",
        modelValue: (__VLS_ctx.user.role),
        options: (__VLS_ctx.roleOptions),
        optionLabel: "label",
        optionValue: "value",
        placeholder: "选择角色",
    }], __VLS_functionalComponentArgsRest(__VLS_61), false));
{
    var __VLS_thisSlot = __VLS_51.slots.footer;
    var __VLS_64 = {}.Button;
    /** @type {[typeof __VLS_components.Button, ]} */ ;
    // @ts-ignore
    var __VLS_65 = __VLS_asFunctionalComponent(__VLS_64, new __VLS_64(__assign(__assign({ 'onClick': {} }, { label: "取消", icon: "pi pi-times" }), { class: "p-button-text text-color-secondary" })));
    var __VLS_66 = __VLS_65.apply(void 0, __spreadArray([__assign(__assign({ 'onClick': {} }, { label: "取消", icon: "pi pi-times" }), { class: "p-button-text text-color-secondary" })], __VLS_functionalComponentArgsRest(__VLS_65), false));
    var __VLS_68 = void 0;
    var __VLS_69 = void 0;
    var __VLS_70 = void 0;
    var __VLS_71 = {
        onClick: (__VLS_ctx.hideDialog)
    };
    var __VLS_67;
    var __VLS_72 = {}.Button;
    /** @type {[typeof __VLS_components.Button, ]} */ ;
    // @ts-ignore
    var __VLS_73 = __VLS_asFunctionalComponent(__VLS_72, new __VLS_72(__assign(__assign(__assign({ 'onClick': {} }, { label: "保存提交", icon: "pi pi-check" }), { class: "p-button-primary" }), { loading: (__VLS_ctx.saving) })));
    var __VLS_74 = __VLS_73.apply(void 0, __spreadArray([__assign(__assign(__assign({ 'onClick': {} }, { label: "保存提交", icon: "pi pi-check" }), { class: "p-button-primary" }), { loading: (__VLS_ctx.saving) })], __VLS_functionalComponentArgsRest(__VLS_73), false));
    var __VLS_76 = void 0;
    var __VLS_77 = void 0;
    var __VLS_78 = void 0;
    var __VLS_79 = {
        onClick: (__VLS_ctx.saveUser)
    };
    var __VLS_75;
}
var __VLS_51;
/** @type {__VLS_StyleScopedClasses['page-container']} */ ;
/** @type {__VLS_StyleScopedClasses['page-header']} */ ;
/** @type {__VLS_StyleScopedClasses['header-titles']} */ ;
/** @type {__VLS_StyleScopedClasses['page-title']} */ ;
/** @type {__VLS_StyleScopedClasses['page-subtitle']} */ ;
/** @type {__VLS_StyleScopedClasses['p-button-primary']} */ ;
/** @type {__VLS_StyleScopedClasses['p-button-rounded']} */ ;
/** @type {__VLS_StyleScopedClasses['shadow-button']} */ ;
/** @type {__VLS_StyleScopedClasses['card-container']} */ ;
/** @type {__VLS_StyleScopedClasses['modern-table']} */ ;
/** @type {__VLS_StyleScopedClasses['user-cell']} */ ;
/** @type {__VLS_StyleScopedClasses['mr-2']} */ ;
/** @type {__VLS_StyleScopedClasses['user-name']} */ ;
/** @type {__VLS_StyleScopedClasses['modern-tag']} */ ;
/** @type {__VLS_StyleScopedClasses['p-button-rounded']} */ ;
/** @type {__VLS_StyleScopedClasses['p-button-danger']} */ ;
/** @type {__VLS_StyleScopedClasses['p-button-text']} */ ;
/** @type {__VLS_StyleScopedClasses['p-button-sm']} */ ;
/** @type {__VLS_StyleScopedClasses['mr-2']} */ ;
/** @type {__VLS_StyleScopedClasses['modern-action']} */ ;
/** @type {__VLS_StyleScopedClasses['p-fluid']} */ ;
/** @type {__VLS_StyleScopedClasses['modern-dialog']} */ ;
/** @type {__VLS_StyleScopedClasses['dialog-content']} */ ;
/** @type {__VLS_StyleScopedClasses['field']} */ ;
/** @type {__VLS_StyleScopedClasses['font-bold']} */ ;
/** @type {__VLS_StyleScopedClasses['required']} */ ;
/** @type {__VLS_StyleScopedClasses['p-error']} */ ;
/** @type {__VLS_StyleScopedClasses['field']} */ ;
/** @type {__VLS_StyleScopedClasses['mt-3']} */ ;
/** @type {__VLS_StyleScopedClasses['font-bold']} */ ;
/** @type {__VLS_StyleScopedClasses['required']} */ ;
/** @type {__VLS_StyleScopedClasses['p-error']} */ ;
/** @type {__VLS_StyleScopedClasses['field']} */ ;
/** @type {__VLS_StyleScopedClasses['mt-3']} */ ;
/** @type {__VLS_StyleScopedClasses['font-bold']} */ ;
/** @type {__VLS_StyleScopedClasses['p-button-text']} */ ;
/** @type {__VLS_StyleScopedClasses['text-color-secondary']} */ ;
/** @type {__VLS_StyleScopedClasses['p-button-primary']} */ ;
var __VLS_dollars;
var __VLS_self = (await Promise.resolve().then(function () { return require('vue'); })).defineComponent({
    setup: function () {
        return {
            DataTable: datatable_1.default,
            Column: column_1.default,
            Button: button_1.default,
            Dialog: dialog_1.default,
            InputText: inputtext_1.default,
            Dropdown: dropdown_1.default,
            Tag: tag_1.default,
            Avatar: avatar_1.default,
            users: users,
            loading: loading,
            userDialog: userDialog,
            user: user,
            submitted: submitted,
            saving: saving,
            roleOptions: roleOptions,
            getRoleSeverity: getRoleSeverity,
            isValidEmail: isValidEmail,
            openNew: openNew,
            hideDialog: hideDialog,
            saveUser: saveUser,
            confirmDeleteUser: confirmDeleteUser,
        };
    },
});
exports.default = (await Promise.resolve().then(function () { return require('vue'); })).defineComponent({
    setup: function () {
        return {};
    },
});
; /* PartiallyEnd: #4569/main.vue */
