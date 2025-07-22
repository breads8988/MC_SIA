import { Given, When, Then } from "@cucumber/cucumber";
import assert from "assert";
import { Utils } from "../common/utils/utils";
import { apiRegistry, buildPayload, buildPartialPayload } from "../support/api/apiManager";

// ========== GIVEN ========== //

Given("I build {string} payload", function (type: string) {
    let world_tracer = Utils.generateWorldTracer();
    let params = {
        world_tracer: world_tracer,
        world_tracer_date: Utils.currentDate(),
        bag_tags: Utils.generateBagTag(),
        file_reference_number: world_tracer,
    };
    this.requestPayload = buildPayload(type, params);
});

Given("I build {string} payload with:", function (type: string, dataTable) {
    const params = dataTable.rowsHash(); // convert table -> object
    this.requestPayload = buildPayload(type, params);
    //console.log(`[${type} payload]:`, this.requestPayload);
});

// ========== WHEN ========== //

When("I create a new {string} without auth", async function (resource: string) {
    const registry = apiRegistry[resource as keyof typeof apiRegistry];
    try {
        this.response = await registry.service.create({ skipAuth: true }, this.requestPayload);
        this.error = null;
    } catch (err: any) {
        this.error = err;
    }
});

When("I create a new {string} successfully", async function (resource: string) {
    const registry = apiRegistry[resource as keyof typeof apiRegistry];
    this.response = await registry.service.create({}, this.requestPayload);
});

// ========== READ (GET) ========== //
When("I get all {string}", async function (resource: string) {
    const registry = apiRegistry[resource as keyof typeof apiRegistry];
    this.response = await registry.service.getAll({});
});

When("I get {string} by id {string}", async function (resource: string, id: string) {
    const registry = apiRegistry[resource as keyof typeof apiRegistry];
    this.response = await registry.service.getById(id, {});
});

// ========== UPDATE (PUT/PATCH) ========== //

When("I update {string} with id {string}", async function (resource: string, id: string) {
    const registry = apiRegistry[resource as keyof typeof apiRegistry];
    this.response = await registry.service.update(id, buildPartialPayload(resource, this.requestPayload));
});

When("I partially update {string} with id {string}", async function (resource: string, id: string) {
    const registry = apiRegistry[resource as keyof typeof apiRegistry];
    this.response = await registry.service.partialUpdate(id, buildPartialPayload(resource, this.requestPayload));
});

// ========== DELETE ========== //

When("I delete {string} by id {string}", async function (resource: string, id: string) {
    const registry = apiRegistry[resource as keyof typeof apiRegistry];
    this.response = await registry.service.delete(id, {});
});

// ========== THEN ========== //
Then("The response status should be '{int}'", function (status: number) {
    assert.strictEqual(this.response?.status, status);
});

Then("The response status error should be '{int}'", function (status: number) {
    assert.strictEqual(this.error?.response?.status, status);
});

Then("I should get Unauthorized error", function () {
    assert.strictEqual(this.error?.response?.status, 401);
    assert.strictEqual(this.error?.response?.data?.error, 'Unauthorized.');
    console.log("Response Status Code:", this.error?.response?.status);
});

// Check response with full expected JSON (path)
Then('The response data should match {string}', function (expectedPath: string) {
    if (!this.response) throw new Error('Response not found!');
    const expected = Utils.loadJson(expectedPath);
    Utils.assertJsonEqual(this.response.data, JSON.stringify(expected));
});

// Check partial JSON with dynamic params
Then('The response should contain:', function (dataTable) {
    if (!this.response) throw new Error('Response not found!');
    const expectedSubset = dataTable.rowsHash(); // key-value từ feature
    Utils.assertJsonContains(this.response.data, JSON.stringify(expectedSubset));
});

// Check 1 field cụ thể
Then('The response field {string} should be {string}', function (path: string, expectedValue: string) {
    if (!this.response) throw new Error('Response not found!');
    Utils.assertFieldEqual(this.response.data, path, expectedValue);
});