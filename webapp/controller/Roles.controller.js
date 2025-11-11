sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageBox",
    "sap/m/Dialog",
    "sap/m/Label",
    "sap/m/Input",
    "sap/m/Button",
    "sap/ui/model/json/JSONModel"
], function (Controller, MessageBox, Dialog, Label, Input, Button, JSONModel) {
    "use strict";

    return Controller.extend("com.my.users.controller.Roles", {
        onInit: function () {
            // FIX: Asegurar que 'isNew' sea un valor booleano, no string.
            const oViewModel = new JSONModel({
                roles: [
                    { roleId: "admin01", roleName: "Admin", isNew: false }, // Cambiado a booleano
                    { roleId: "admin0235", roleName: "Admin", isNew: true } // Cambiado a booleano
                ],
                apps: [
                    { appId: "Gestion_Producto_alica", appName: "Sin nombre", isNewA: true  }
                ],
                selectedRole: null,
                selectedApp: null
            });
            this.getView().setModel(oViewModel, "viewModel");
        },

        // ======================================================
        //  ROLES
        // ======================================================
        onRoleSelectionChange: function (oEvent) {
            const oTable = oEvent.getSource();
            const oSelectedIndex = oTable.getSelectedIndex();
            if (oSelectedIndex >= 0) {
                const oContext = oTable.getContextByIndex(oSelectedIndex);
                const oRole = oContext.getObject();
                this.getView().getModel("viewModel").setProperty("/selectedRole", oRole);
            } else {
                this.getView().getModel("viewModel").setProperty("/selectedRole", null);
            }
        },

        onAddRole: function () {
            const oDialog = new Dialog({
                title: "Agregar Rol",
                content: [
                    new Label({ text: "ID del Rol", labelFor: "idRoleInput" }),
                    new Input("idRoleInput"),
                    new Label({ text: "Nombre del Rol", labelFor: "nameRoleInput" }),
                    new Input("nameRoleInput")
                ],
                beginButton: new Button({
                    text: "Guardar",
                    press: function () {
                        const roleId = sap.ui.getCore().byId("idRoleInput").getValue();
                        const roleName = sap.ui.getCore().byId("nameRoleInput").getValue();

                        if (!roleId || !roleName) {
                            MessageBox.warning("Por favor ingresa todos los campos.");
                            return;
                        }

                        const oModel = this.getView().getModel("viewModel");
                        const aRoles = oModel.getProperty("/roles");
                        
                        // Añadir 'isNew: true' al nuevo rol
                        aRoles.push({ roleId, roleName, isNew: true }); 
                        
                        oModel.setProperty("/roles", aRoles);
                        oDialog.close();
                    }.bind(this)
                }),
                endButton: new Button({
                    text: "Cancelar",
                    press: function () {
                        oDialog.close();
                    }
                }),
                afterClose: function () {
                    oDialog.destroy();
                }
            });

            oDialog.open();
        },

        onEditRole: function () {
            const oSelected = this.getView().getModel("viewModel").getProperty("/selectedRole");
            if (!oSelected) {
                MessageBox.warning("Selecciona un rol para editar.");
                return;
            }

            const oDialog = new Dialog({
                title: "Editar Rol",
                content: [
                    new Label({ text: "Nombre del Rol", labelFor: "editRoleNameInput" }),
                    new Input("editRoleNameInput", { value: oSelected.roleName })
                ],
                beginButton: new Button({
                    text: "Guardar",
                    press: function () {
                        const newName = sap.ui.getCore().byId("editRoleNameInput").getValue();
                        if (!newName) {
                            MessageBox.warning("El nombre no puede estar vacío.");
                            return;
                        }

                        const oModel = this.getView().getModel("viewModel");
                        const aRoles = oModel.getProperty("/roles");
                        const index = aRoles.findIndex(r => r.roleId === oSelected.roleId);
                        
                        if (index !== -1) {
                            aRoles[index].roleName = newName;
                            // Opcional: Marcar el rol como "Nuevo/Modificado" al editarlo
                            aRoles[index].isNew = true; 
                            oModel.setProperty("/roles", aRoles);
                        }
                        oDialog.close();
                    }.bind(this)
                }),
                endButton: new Button({
                    text: "Cancelar",
                    press: function () {
                        oDialog.close();
                    }
                }),
                afterClose: function () {
                    oDialog.destroy();
                }
            });

            oDialog.open();
        },

        onDeleteRole: function () {
            const oSelected = this.getView().getModel("viewModel").getProperty("/selectedRole");
            if (!oSelected) {
                MessageBox.warning("Selecciona un rol para eliminar.");
                return;
            }

            MessageBox.confirm(
                `¿Deseas eliminar el rol "${oSelected.roleName}"?`,
                {
                    actions: [MessageBox.Action.YES, MessageBox.Action.NO],
                    onClose: function (sAction) {
                        if (sAction === MessageBox.Action.YES) {
                            const oModel = this.getView().getModel("viewModel");
                            const aRoles = oModel.getProperty("/roles").filter(r => r.roleId !== oSelected.roleId);
                            oModel.setProperty("/roles", aRoles);
                            oModel.setProperty("/selectedRole", null);
                        }
                    }.bind(this)
                }
            );
        },

        // Implementación pendiente en el controlador
        onSearchRoles: function (oEvent) {
             // Lógica de filtrado de roles...
        },

        // ======================================================
        //  APLICACIONES
        // ======================================================
        onAppSelectionChange: function (oEvent) {
            const oTable = oEvent.getSource();
            const oSelectedIndex = oTable.getSelectedIndex();
            if (oSelectedIndex >= 0) {
                const oContext = oTable.getContextByIndex(oSelectedIndex);
                const oApp = oContext.getObject();
                this.getView().getModel("viewModel").setProperty("/selectedApp", oApp);
            } else {
                this.getView().getModel("viewModel").setProperty("/selectedApp", null);
            }
        },

        onAddApp: function () {
            const oDialog = new Dialog({
                title: "Agregar Aplicación",
                content: [
                    new Label({ text: "ID de la App", labelFor: "idAppInput" }),
                    new Input("idAppInput"),
                    new Label({ text: "Nombre de la Aplicación", labelFor: "nameAppInput" }),
                    new Input("nameAppInput")
                ],
                beginButton: new Button({
                    text: "Guardar",
                    press: function () {
                        const appId = sap.ui.getCore().byId("idAppInput").getValue();
                        const appName = sap.ui.getCore().byId("nameAppInput").getValue();

                        if (!appId || !appName) {
                            MessageBox.warning("Por favor ingresa todos los campos.");
                            return;
                        }

                        const oModel = this.getView().getModel("viewModel");
                        const aApps = oModel.getProperty("/apps");
                        aApps.push({ appId, appName });
                        oModel.setProperty("/apps", aApps);
                        oDialog.close();
                    }.bind(this)
                }),
                endButton: new Button({
                    text: "Cancelar",
                    press: function () {
                        oDialog.close();
                    }
                }),
                afterClose: function () {
                    oDialog.destroy();
                }
            });

            oDialog.open();
        },

        onEditApp: function () {
            const oSelected = this.getView().getModel("viewModel").getProperty("/selectedApp");
            if (!oSelected) {
                MessageBox.warning("Selecciona una aplicación para editar.");
                return;
            }

            const oDialog = new Dialog({
                title: "Editar Aplicación",
                content: [
                    new Label({ text: "Nombre de la Aplicación", labelFor: "editAppNameInput" }),
                    new Input("editAppNameInput", { value: oSelected.appName })
                ],
                beginButton: new Button({
                    text: "Guardar",
                    press: function () {
                        const newName = sap.ui.getCore().byId("editAppNameInput").getValue();
                        if (!newName) {
                            MessageBox.warning("El nombre no puede estar vacío.");
                            return;
                        }

                        const oModel = this.getView().getModel("viewModel");
                        const aApps = oModel.getProperty("/apps");
                        const index = aApps.findIndex(a => a.appId === oSelected.appId);
                        if (index !== -1) {
                            aApps[index].appName = newName;
                            oModel.setProperty("/apps", aApps);
                        }
                        oDialog.close();
                    }.bind(this)
                }),
                endButton: new Button({
                    text: "Cancelar",
                    press: function () {
                        oDialog.close();
                    }
                }),
                afterClose: function () {
                    oDialog.destroy();
                }
            });

            oDialog.open();
        },

        onDeleteApp: function () {
            const oSelected = this.getView().getModel("viewModel").getProperty("/selectedApp");
            if (!oSelected) {
                MessageBox.warning("Selecciona una aplicación para eliminar.");
                return;
            }

            MessageBox.confirm(
                `¿Deseas eliminar la aplicación "${oSelected.appName}"?`,
                {
                    actions: [MessageBox.Action.YES, MessageBox.Action.NO],
                    onClose: function (sAction) {
                        if (sAction === MessageBox.Action.YES) {
                            const oModel = this.getView().getModel("viewModel");
                            const aApps = oModel.getProperty("/apps").filter(a => a.appId !== oSelected.appId);
                            oModel.setProperty("/apps", aApps);
                            oModel.setProperty("/selectedApp", null);
                        }
                    }.bind(this)
                }
            );
        },

        // Implementación pendiente en el controlador
        onSearchApps: function (oEvent) {
            // Lógica de filtrado de aplicaciones...
        }
    });
});