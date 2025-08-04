import { Page, Locator, expect } from '@playwright/test';
import { dropdownFieldMap } from '../common/mappings/dropdown';

class ClaimDetailPage {
  protected page: Page;

  constructor(page: Page) {
    this.page = page;
  }
  // Claim
  searchClaim= (fieldName: string) => this.page.locator(`//*[contains(text(),'${fieldName}')]//following::a[1]`);
  btnViewdetailClaim= (fieldName: string) => this.page.locator(`//*[contains(text(),'${fieldName}')]//following::a[1]`);
// Tab in claim
  btnTab = (fieldName: string) => this.page.locator(`//*[@id="tab-html-id"]//span[contains(text(),'${fieldName}')]`);
// IR box
  IRcheckedbox = () => this.page.locator(`//div[@class='w-4.5 h-4.5 bg-activated rounded-sm p-1']`);
//confirmIR
  generalButton = (fieldName: string) => this.page.locator(`//*[contains(@aria-label,'${fieldName}')]`);
  //Add damage button
  btnAddDamage = (fieldName: string) => this.page.locator(`(//*[contains(@aria-label,'${fieldName}')])[1]`);
//dropdown Add assessment
  btnDropdown = (fieldName: string)=> this.page.locator(`//select[@id='${fieldName}']`);
  dropdownDamageArea = (fieldName: string)=> this.page.locator(`//*[@id="assessment_damage_area"]/option[contains(text(),'${fieldName}')]`);
  dropdownDamageIssue = (fieldName: string)=> this.page.locator(`//*[@id="assessment_damage_issue"]/option[contains(text(),'${fieldName}')]`);
  boxconfidence = ()=> this.page.locator(`//*[@id="assessment_confidence"]`);
  dropdownTreatment = (fieldName: string)=> this.page.locator(`//*[@id="assessment_treatment"]/option[contains(text(),'${fieldName}')]`);

  //Verify Tab in claim 
    async checkTab(tabField: string, statusTab: string): Promise<void> {
        switch (statusTab.toLowerCase()){
            case "visible":
                await expect(this.btnTab(tabField)).toBeVisible();
                break;
            case "hidden":
                await expect(this.btnTab(tabField)).toBeHidden();
                break;
            default:
                throw new Error(`Invalid status: ${statusTab}`);
        }
      }
// uncheck Internal review
  // async verifystatusIR(fieldName:string): Promise<void> {
  //   const locator = this.IRcheckedbox();
  //   const isVisible = await locator.isVisible();
  //   if (isVisible == true) {
  //     await locator.click();
  //     await this.generalButton(fieldName).click();
  //   }
  // }

async verifystatusIR(): Promise<boolean>{
  let statusIR: boolean;console.log("HI1");
const checkisVisible = await this.IRcheckedbox().isVisible();
  if (checkisVisible) {
    statusIR = true; 
  } else {
    statusIR = false;
  } 
  console.log(statusIR);
  return statusIR;
  }


//select Add assessment damage button 
    async clickButton(fieldName: string): Promise<void> {
    await this.generalButton(fieldName).waitFor({ state: 'visible' });
    await this.generalButton(fieldName).click();
    
  }
 async addAssessmentbtn(): Promise<void> {  
  let status = await this.verifystatusIR(); 
  if (status === true) {
    await this.page.locator('//*[@id="btn-reviewed"]/div/div').click();
    await this.generalButton("Yes").click();
  }
    await this.btnAddDamage("Add Damage Part").click();
}
   async inputConfidence(fieldName: string): Promise<void> {
        await this.boxconfidence().fill(fieldName);
        await this.btnDropdown("assessment_treatment").click();
        await this.page.locator(`//*[@id="newAssessmentForm"]//button[contains(text(),'Add Damage')]`).click(); 


    
  }


    // await this.btnDropdown("assessment_damage_area").click();
  //   await this.dropdownDamageArea(damageArea).click();
  //   // await this.btnDropdown("assessment_damage_issue").click();
  //   await this.dropdownDamageArea(damageIssue).click();
  //   // await this.boxconfidence().click();
  //   await this.boxconfidence().fill(confidence);
  //   // await this.btnDropdown("assessment_treatment").click();
  //   await this.dropdownDamageArea(treatment).click();
  //   await this.page.locator(`//*[@id="newAssessmentForm"]//button[contains(text(),'Add Damage')]`).click(); 
  // }  
  // Viewdetail claim
  async VerifyClaimdetail(fieldName: any): Promise<void> {
  await this.searchClaim(fieldName).click();

    await this.btnViewdetailClaim(fieldName).click();
  }
}



export default ClaimDetailPage;