sap.ui.define([
    "./BaseController",
    "sap/ui/model/json/JSONModel",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator",
    "sap/m/MessageBox"
], function (BaseController, JSONModel, Filter, FilterOperator, MessageBox) {
    "use strict";

    return BaseController.extend("com.my.users.controller.Roles", {
        onInit: function () {
            // Datos simulados de aplicaciones
            var aApplications = [
                { APPID: "APP001", AppName: "Gestión de Usuarios" },
                { APPID: "APP002", AppName: "Gestión de Pagos" },
                { APPID: "APP003", AppName: "Reportes y Estadísticas" }
            ];

            // Datos simulados de roles
            var aRoles = [
                { RoleID: "R001", RoleName: "Administrador", Description: "Acceso completo" },
                { RoleID: "R002", RoleName: "Instructor", Description: "Acceso a clases asignadas" },
                { RoleID: "R003", RoleName: "Cliente", Description: "Acceso limitado" }
            ];

            var oModel = new JSONModel({
                applications: aApplications,
                roles: aRoles,
                selectedAppId: null,
                selectedRole: null
            });

            this.getView().setModel(oModel, "viewModel");
        },

        // Selección de aplicación
        onAppSelectionChange: function (oEvent) {
            var sAppId = oEvent.getSource().getSelectedKey();
            this.getView().getModel("viewModel").setProperty("/selectedAppId", sAppId);
        },

        // Filtros de búsqueda
        onSearchApps: function (oEvent) {
            var sQuery = oEvent.getParameter("newValue");
            var oTable = this.byId("appsTable");
            var oBinding = oTable.getBinding("rows");
            var aFilter = [];

            if (sQuery) {
                aFilter.push(new Filter("AppName", FilterOperator.Contains, sQuery));
            }
            oBinding.filter(aFilter);
        },

        onSearchRoles: function (oEvent) {
            var sQuery = oEvent.getParameter("newValue");
            var oTable = this.byId("rolesTable");
            var oBinding = oTable.getBinding("rows");
            var aFilter = [];

            if (sQuery) {
                aFilter.push(new Filter("RoleName", FilterOperator.Contains, sQuery));
            }
            oBinding.filter(aFilter);
        },

        // Botones CRUD (mock)
        onAddApp: function () {
            MessageBox.information("Agregar nueva aplicación (simulado)");
        },

        onEditApp: function () {
            MessageBox.information("Editar aplicación seleccionada (simulado)");
        },

        onDeleteApp: function () {
            MessageBox.confirm("¿Deseas eliminar esta aplicación?", {
                onClose: function (sAction) {
                    if (sAction === MessageBox.Action.OK) {
                        MessageBox.success("Aplicación eliminada (simulada)");
                    }
                }
            });
        },

        onAddRole: function () {
            MessageBox.information("Agregar nuevo rol (simulado)");
        },

        onEditRole: function () {
            MessageBox.information("Editar rol (simulado)");
        },

        onDeleteRole: function () {
            MessageBox.confirm("¿Deseas eliminar este rol?", {
                onClose: function (sAction) {
                    if (sAction === MessageBox.Action.OK) {
                        MessageBox.success("Rol eliminado (simulado)");
                    }
                }
            });
        }
    });
});
