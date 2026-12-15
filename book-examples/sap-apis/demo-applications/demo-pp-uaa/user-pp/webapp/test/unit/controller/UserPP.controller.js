/*global QUnit*/

sap.ui.define([
	"userpp/controller/UserPP.controller"
], function (Controller) {
	"use strict";

	QUnit.module("UserPP Controller");

	QUnit.test("I should test the UserPP controller", function (assert) {
		var oAppController = new Controller();
		oAppController.onInit();
		assert.ok(oAppController);
	});

});
