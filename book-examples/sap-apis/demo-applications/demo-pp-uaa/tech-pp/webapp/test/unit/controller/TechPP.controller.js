/*global QUnit*/

sap.ui.define([
	"techpp/controller/TechPP.controller"
], function (Controller) {
	"use strict";

	QUnit.module("TechPP Controller");

	QUnit.test("I should test the TechPP controller", function (assert) {
		var oAppController = new Controller();
		oAppController.onInit();
		assert.ok(oAppController);
	});

});
