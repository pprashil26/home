/*
 * Life Home - IndexedDB Schema V1
 * Database: LifeHomeDB | Version: 1
 * Backup format: life-home-backup
 */
"use strict";

export const DB_NAME = "LifeHomeDB";
export const DB_VERSION = 1;
export const APP_NAME = "Life Home";
export const APP_VERSION = "1.0.1";
export const SCHEMA_VERSION = 1;
export const CHECKLIST_LIBRARY_VERSION = 1;
export const BACKUP_FORMAT = "life-home-backup";
export const BACKUP_FORMAT_VERSION = 1;
export const PRIMARY_PROPERTY_ID = "primary-property";

export const STORE_NAMES = Object.freeze({
  PROPERTY: "property",
  TASK_DEFINITIONS: "taskDefinitions",
  TASK_OCCURRENCES: "taskOccurrences",
  CHECK_RECORDS: "checkRecords",
  ISSUES: "issues",
  ATTACHMENTS: "attachments",
  CONTRACTORS: "contractors",
  SETTINGS: "settings",
  RECOVERY_SNAPSHOTS: "recoverySnapshots"
});
export const ALL_STORE_NAMES = Object.freeze(Object.values(STORE_NAMES));

export const PROPERTY_TYPES = Object.freeze(["house", "townhouse", "apartment", "duplex", "other"]);
export const OCCUPANCY_TYPES = Object.freeze(["owner_occupied", "investment", "rental", "other"]);
export const TASK_AREAS = Object.freeze(["bathroom", "kitchen", "laundry", "living_areas", "ventilation", "electrical", "fire_safety", "plumbing", "roof", "gutters_drainage", "exterior", "structure", "pests", "heating_cooling", "solar", "pool", "fencing_decking", "garden_trees", "general"]);
export const RISK_CATEGORIES = Object.freeze(["water_damage", "fire_safety", "electrical_safety", "structural", "mould_moisture", "pest", "weather", "equipment_failure", "security", "general_maintenance"]);
export const TASK_PRIORITIES = Object.freeze(["routine", "important", "safety"]);
export const ISSUE_PRIORITIES = Object.freeze(["low", "medium", "high", "urgent"]);
export const WORK_LEVELS = Object.freeze(["visual_check", "simple_maintenance", "professional_recommended", "licensed_professional_required"]);
export const FREQUENCIES = Object.freeze(["monthly", "every_n_months", "quarterly", "six_monthly", "yearly", "every_n_years", "after_event", "once", "custom"]);
export const OCCURRENCE_STATUSES = Object.freeze(["upcoming", "due", "completed", "skipped", "not_applicable", "deferred"]);
export const CHECK_RESULTS = Object.freeze(["ok", "monitor", "action_needed", "not_applicable"]);
export const ISSUE_STATUSES = Object.freeze(["open", "monitoring", "scheduled", "in_progress", "resolved", "closed_no_action"]);
export const RESPONSIBILITY_TYPES = Object.freeze(["owner", "tenant", "landlord", "strata", "shared", "unknown"]);
export const TRADE_TYPES = Object.freeze(["plumber", "electrician", "builder", "roofer", "pest_controller", "hvac_technician", "pool_technician", "tiler", "waterproofing_specialist", "gutter_cleaner", "arborist", "handyperson", "other"]);
export const ATTACHMENT_OWNER_TYPES = Object.freeze(["check_record", "issue"]);
export const ATTACHMENT_PURPOSES = Object.freeze(["general", "before", "after", "damage", "repair", "receipt", "invoice"]);

export class LifeHomeDBError extends Error {
  constructor(code, message, details = null) {
    super(message); this.name = "LifeHomeDBError"; this.code = code; this.details = details;
  }
}

export const nowISO = () => new Date().toISOString();
export function todayLocalISO() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
}
export function createUUID() {
  if (crypto?.randomUUID) return crypto.randomUUID();
  if (!crypto?.getRandomValues) throw new LifeHomeDBError("UUID_UNAVAILABLE", "Secure UUID generation is unavailable.");
  const b = new Uint8Array(16); crypto.getRandomValues(b); b[6]=(b[6]&15)|64; b[8]=(b[8]&63)|128;
  const h=[...b].map(x=>x.toString(16).padStart(2,"0")).join("");
  return `${h.slice(0,8)}-${h.slice(8,12)}-${h.slice(12,16)}-${h.slice(16,20)}-${h.slice(20)}`;
}
export const createPrefixedId = prefix => `${prefix}-${createUUID()}`;
export function assertISODate(v, field="date") {
  if (!(typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(`${v}T00:00:00Z`)))) throw new LifeHomeDBError("INVALID_DATE", `${field} must use YYYY-MM-DD.`, {field, value:v});
}
export function createTaskOccurrenceId(taskId, scheduledDate) { if (!taskId) throw new LifeHomeDBError("TASK_ID_REQUIRED", "taskDefinitionId is required."); assertISODate(scheduledDate,"scheduledDate"); return `${taskId}__${scheduledDate}`; }
export function createPeriodKey(date) { assertISODate(date); return date.slice(0,7); }

export function createDefaultPropertyRecord() {
  const t=nowISO();
  return {id:PRIMARY_PROPERTY_ID,schemaVersion:1,revision:1,name:"Home",propertyType:"house",occupancyType:"owner_occupied",approximateBuildYear:null,postcode:"",state:"NSW",country:"AU",timezone:"Australia/Sydney",profile:{bathroomCount:1,hasLaundry:true,hasClothesDryer:false,hasDishwasher:false,hasGas:false,hasDuctedHVAC:false,hasSplitSystems:false,splitSystemCount:0,hasFireplace:false,hasHotWaterSystem:true,hasSolarPanels:false,hasPool:false,hasDeck:false,hasAccessibleGutters:true,hasLargeNearbyTrees:false,termiteRiskKnown:false,previousTermiteTreatment:false,isStrataManaged:false},safetyEquipment:{smokeAlarmCount:null,smokeAlarmType:"unknown",smokeAlarmInstallationDate:null,hasFireExtinguisher:false,hasFireBlanket:false},preferences:{weekStartsOn:1,defaultCurrency:"AUD",dateFormat:"DD MMM YYYY",seasonalRegion:"southern_hemisphere",financialYearStartMonth:7},createdAt:t,updatedAt:t,archivedAt:null};
}
export function createDefaultSettingsRecords() {
  const t=nowISO();
  return [
    {key:"app-settings",schemaVersion:1,revision:1,value:{appVersion:APP_VERSION,checklistLibraryVersion:1,theme:"system",compactMode:true,showCompletedThisMonth:true,completedTaskCollapseMode:"collapsed",defaultHistoryFilter:"all",backupReminderEnabled:true,backupReminderDays:30,lastSuccessfulBackupAt:null,photoCompressionEnabled:true,photoMaxLongEdge:1600,photoQuality:0.82,diagnosticsEnabled:true},updatedAt:t},
    {key:"storage-health",schemaVersion:1,revision:1,value:{lastCheckedAt:null,lastStatus:"not_checked",lastError:null},updatedAt:t},
    {key:"backup-state",schemaVersion:1,revision:1,value:{lastSuccessfulBackupAt:null,lastBackupChecksum:null,lastBackupRecordCounts:null},updatedAt:t},
    {key:"service-worker-state",schemaVersion:1,revision:1,value:{expectedAppVersion:APP_VERSION,reportedAppVersion:null,lastHandshakeAt:null},updatedAt:t}
  ];
}

function base(id) { const t=nowISO(); return {id,schemaVersion:1,revision:1,createdAt:t,updatedAt:t,archivedAt:null}; }
export function createTaskDefinitionRecord(input) {
  if (!input?.title?.trim()) throw new LifeHomeDBError("TITLE_REQUIRED","Task title is required.");
  if (!TASK_AREAS.includes(input.area)) throw new LifeHomeDBError("INVALID_AREA","A supported task area is required.");
  const frequency=input.schedule?.frequency||"monthly"; if (!FREQUENCIES.includes(frequency)) throw new LifeHomeDBError("INVALID_FREQUENCY","Unsupported frequency.");
  return {...base(input.id||createPrefixedId("task")),title:input.title.trim(),shortTitle:(input.shortTitle||input.title).trim(),guidance:(input.guidance||"").trim(),completionHint:(input.completionHint||"").trim(),area:input.area,subArea:input.subArea||"general",riskCategory:input.riskCategory||"general_maintenance",priority:input.priority||"routine",taskType:input.taskType||"inspection",workLevel:input.workLevel||"visual_check",professionalRecommended:Boolean(input.professionalRecommended),professionalType:input.professionalType||null,schedule:{frequency,interval:input.schedule?.interval||1,anchorDate:input.schedule?.anchorDate||todayLocalISO(),preferredMonths:[...(input.schedule?.preferredMonths||[])],preferredDayOfMonth:input.schedule?.preferredDayOfMonth??1,dueWindowDays:input.schedule?.dueWindowDays??31,warningDaysBefore:input.schedule?.warningDaysBefore??3,allowEarlyCompletionDays:input.schedule?.allowEarlyCompletionDays??7,afterEventType:input.schedule?.afterEventType||null},applicability:{status:input.applicability?.status||"applicable",requiredPropertyFeatures:[...(input.applicability?.requiredPropertyFeatures||[])],excludedPropertyTypes:[...(input.applicability?.excludedPropertyTypes||[])],responsibility:input.applicability?.responsibility||"owner"},source:{publisher:input.source?.publisher||"User",sourceType:input.source?.sourceType||"user_created",sourceTitle:input.source?.sourceTitle||"",sourceReference:input.source?.sourceReference||"",sourceUrl:input.source?.sourceUrl||null,checklistVersion:input.source?.checklistVersion||1},lifecycle:{componentName:input.lifecycle?.componentName||null,installedDate:input.lifecycle?.installedDate||null,expectedLifeMinYears:input.lifecycle?.expectedLifeMinYears??null,expectedLifeMaxYears:input.lifecycle?.expectedLifeMaxYears??null,replacementWarningMonths:input.lifecycle?.replacementWarningMonths??12},active:input.active!==false,systemTask:Boolean(input.systemTask),userEditable:input.userEditable!==false,sortOrder:input.sortOrder??1000};
}
export function createTaskOccurrenceRecord({taskDefinition,scheduledDate,dueDate,availableFromDate=scheduledDate}) {
  if(!taskDefinition?.id) throw new LifeHomeDBError("TASK_REQUIRED","Task definition is required."); [scheduledDate,dueDate,availableFromDate].forEach((d,i)=>assertISODate(d,["scheduledDate","dueDate","availableFromDate"][i]));
  const t=nowISO(); return {...base(createTaskOccurrenceId(taskDefinition.id,scheduledDate)),taskDefinitionId:taskDefinition.id,propertyId:PRIMARY_PROPERTY_ID,periodKey:createPeriodKey(scheduledDate),scheduledDate,dueDate,availableFromDate,status:"upcoming",completionRecordId:null,scheduleSnapshot:{title:taskDefinition.title,area:taskDefinition.area,priority:taskDefinition.priority,frequency:taskDefinition.schedule.frequency,checklistVersion:taskDefinition.source?.checklistVersion||1},deferredUntil:null,deferredReason:null,generatedAt:t,completedAt:null};
}
export function createCheckRecord({taskDefinition,taskOccurrence,result,note="",completedDate=todayLocalISO()}) {
  if(!CHECK_RESULTS.includes(result)) throw new LifeHomeDBError("INVALID_RESULT","Unsupported check result."); assertISODate(completedDate,"completedDate");
  const t=nowISO(); return {...base(createPrefixedId("check")),propertyId:PRIMARY_PROPERTY_ID,taskDefinitionId:taskDefinition.id,taskOccurrenceId:taskOccurrence.id,completedDate,completedAt:t,result,note:note.trim(),hasIssue:result==="action_needed",issueIds:[],attachmentIds:[],cost:{amount:null,currency:"AUD"},taskSnapshot:{title:taskDefinition.title,guidance:taskDefinition.guidance||"",area:taskDefinition.area,subArea:taskDefinition.subArea||"general",priority:taskDefinition.priority,frequency:taskDefinition.schedule.frequency,sourcePublisher:taskDefinition.source?.publisher||"User",checklistVersion:taskDefinition.source?.checklistVersion||1},verification:{saveStatus:"pending",verifiedAt:null,contentHash:null}};
}
export function createIssueRecord(input) {
  if(!input?.title?.trim()) throw new LifeHomeDBError("TITLE_REQUIRED","Issue title is required."); const discoveredDate=input.discoveredDate||todayLocalISO(); assertISODate(discoveredDate,"discoveredDate");
  return {...base(createPrefixedId("issue")),propertyId:PRIMARY_PROPERTY_ID,originatingCheckRecordId:input.originatingCheckRecordId||null,originatingTaskDefinitionId:input.originatingTaskDefinitionId||null,title:input.title.trim(),description:(input.description||"").trim(),area:input.area||"general",riskCategory:input.riskCategory||"general_maintenance",priority:input.priority||"medium",status:input.status||"open",discoveredDate,followUpDate:input.followUpDate||null,resolvedDate:null,responsibility:input.responsibility||"owner",recommendedAction:(input.recommendedAction||"").trim(),resolutionNote:null,contractorId:null,referenceNumber:null,estimatedCost:{amount:null,currency:"AUD"},actualCost:{amount:null,currency:"AUD"},relatedCheckRecordIds:input.originatingCheckRecordId?[input.originatingCheckRecordId]:[],attachmentIds:[]};
}

let dbPromise=null;
export function openLifeHomeDB() {
  if(dbPromise) return dbPromise;
  dbPromise=new Promise((resolve,reject)=>{
    if(!("indexedDB" in globalThis)) return reject(new LifeHomeDBError("INDEXEDDB_UNAVAILABLE","IndexedDB is unavailable."));
    const req=indexedDB.open(DB_NAME,DB_VERSION);
    req.onupgradeneeded=e=>{ if(e.oldVersion<1) createSchemaV1(req.result,req.transaction); };
    req.onsuccess=()=>{ const db=req.result; db.onversionchange=()=>{db.close();dbPromise=null;}; db.onclose=()=>{dbPromise=null;}; resolve(db); };
    req.onerror=()=>{dbPromise=null;reject(new LifeHomeDBError("DATABASE_OPEN_FAILED","Life Home could not open its local database.",req.error));};
    req.onblocked=()=>console.warn("Life Home database upgrade is blocked by another open tab.");
  }); return dbPromise;
}
function idx(store,name,keyPath,unique=false){store.createIndex(name,keyPath,{unique});}
function createSchemaV1(db,tx){
  let s=db.createObjectStore(STORE_NAMES.PROPERTY,{keyPath:"id"}); idx(s,"byPropertyType","propertyType"); idx(s,"byUpdatedAt","updatedAt");
  s=db.createObjectStore(STORE_NAMES.TASK_DEFINITIONS,{keyPath:"id"}); idx(s,"byActive","active");idx(s,"byArea","area");idx(s,"byFrequency","schedule.frequency");idx(s,"bySource","source.publisher");idx(s,"bySortOrder","sortOrder");idx(s,"byAreaSortOrder",["area","sortOrder"]);idx(s,"byActiveSortOrder",["active","sortOrder"]);idx(s,"byUpdatedAt","updatedAt");
  s=db.createObjectStore(STORE_NAMES.TASK_OCCURRENCES,{keyPath:"id"});idx(s,"byDueDate","dueDate");idx(s,"byScheduledDate","scheduledDate");idx(s,"byStatus","status");idx(s,"byTaskId","taskDefinitionId");idx(s,"byTaskDueDate",["taskDefinitionId","dueDate"]);idx(s,"byStatusDueDate",["status","dueDate"]);idx(s,"byPeriodKey","periodKey");idx(s,"byPeriodStatus",["periodKey","status"]);idx(s,"byCompletionRecordId","completionRecordId");
  s=db.createObjectStore(STORE_NAMES.CHECK_RECORDS,{keyPath:"id"});idx(s,"byCompletedDate","completedDate");idx(s,"byCompletedAt","completedAt");idx(s,"byTaskId","taskDefinitionId");idx(s,"byOccurrenceId","taskOccurrenceId",true);idx(s,"byResult","result");idx(s,"byArea","taskSnapshot.area");idx(s,"byIssueFlag","hasIssue");idx(s,"byTaskCompletedDate",["taskDefinitionId","completedDate"]);idx(s,"byArchivedAt","archivedAt");
  s=db.createObjectStore(STORE_NAMES.ISSUES,{keyPath:"id"});idx(s,"byStatus","status");idx(s,"byPriority","priority");idx(s,"byFollowUpDate","followUpDate");idx(s,"byDiscoveredDate","discoveredDate");idx(s,"byArea","area");idx(s,"byContractorId","contractorId");idx(s,"byStatusFollowUp",["status","followUpDate"]);idx(s,"byOriginatingCheckRecordId","originatingCheckRecordId");idx(s,"byOriginatingTaskDefinitionId","originatingTaskDefinitionId");idx(s,"byArchivedAt","archivedAt");
  s=db.createObjectStore(STORE_NAMES.ATTACHMENTS,{keyPath:"id"});idx(s,"byOwnerType","ownerType");idx(s,"byOwnerId","ownerId");idx(s,"byOwner",["ownerType","ownerId"]);idx(s,"byCapturedDate","capturedDate");idx(s,"byChecksum","checksum");idx(s,"byArchivedAt","archivedAt");
  s=db.createObjectStore(STORE_NAMES.CONTRACTORS,{keyPath:"id"});idx(s,"byBusinessName","businessName");idx(s,"byTradeType","tradeType");idx(s,"byPreferred","preferred");idx(s,"byActive","active");idx(s,"byTradeActive",["tradeType","active"]);idx(s,"byArchivedAt","archivedAt");
  s=db.createObjectStore(STORE_NAMES.SETTINGS,{keyPath:"key"});idx(s,"byUpdatedAt","updatedAt");
  s=db.createObjectStore(STORE_NAMES.RECOVERY_SNAPSHOTS,{keyPath:"id"});idx(s,"byCreatedAt","createdAt");idx(s,"byReason","reason");idx(s,"byVerified","verified");idx(s,"byPinned","pinned");
  tx.objectStore(STORE_NAMES.PROPERTY).add(createDefaultPropertyRecord()); const settings=tx.objectStore(STORE_NAMES.SETTINGS); createDefaultSettingsRecords().forEach(x=>settings.add(x));
}
export const requestToPromise=req=>new Promise((res,rej)=>{req.onsuccess=()=>res(req.result);req.onerror=()=>rej(req.error);});
export const transactionToPromise=tx=>new Promise((res,rej)=>{tx.oncomplete=()=>res();tx.onerror=()=>rej(tx.error);tx.onabort=()=>rej(tx.error||new LifeHomeDBError("TRANSACTION_ABORTED","Transaction aborted."));});
export async function getRecord(store,id){const db=await openLifeHomeDB(),tx=db.transaction(store,"readonly"),done=transactionToPromise(tx),value=await requestToPromise(tx.objectStore(store).get(id));await done;return value||null;}
export async function getAllRecords(store){const db=await openLifeHomeDB(),tx=db.transaction(store,"readonly"),done=transactionToPromise(tx),value=await requestToPromise(tx.objectStore(store).getAll());await done;return value;}
export async function countRecords(store){const db=await openLifeHomeDB(),tx=db.transaction(store,"readonly"),done=transactionToPromise(tx),value=await requestToPromise(tx.objectStore(store).count());await done;return value;}
function prep(record,existing=null){const t=nowISO();return {...structuredClone(existing||{}),...structuredClone(record),id:existing?.id||record.id,schemaVersion:existing?.schemaVersion||record.schemaVersion||1,revision:existing?(existing.revision||0)+1:(record.revision||1),createdAt:existing?.createdAt||record.createdAt||t,updatedAt:t,archivedAt:record.archivedAt??existing?.archivedAt??null};}
function verifyKeyedRecord(exp,saved){if(!saved)throw new LifeHomeDBError("SAVE_READBACK_MISSING","Saved record was not found on read-back.");if((saved.id??saved.key)!==(exp.id??exp.key)||saved.revision!==exp.revision||saved.updatedAt!==exp.updatedAt)throw new LifeHomeDBError("SAVE_READBACK_MISMATCH","Saved record failed read-back verification.");}
function verify(exp,saved){return verifyKeyedRecord(exp,saved);}
export async function verifiedPut(store,record){const key=record.id??record.key;if(key===undefined)throw new LifeHomeDBError("RECORD_KEY_REQUIRED","A record id or key is required.");const existing=await getRecord(store,key),prepared=prep(record,existing),db=await openLifeHomeDB(),tx=db.transaction(store,"readwrite"),done=transactionToPromise(tx);await requestToPromise(tx.objectStore(store).put(prepared));await done;const saved=await getRecord(store,key);verifyKeyedRecord(prepared,saved);return saved;}
export async function verifiedUpdate(store,id,changes){const existing=await getRecord(store,id);if(!existing)throw new LifeHomeDBError("RECORD_NOT_FOUND",`${id} was not found in ${store}.`);return verifiedPut(store,{...existing,...changes});}
export const archiveRecord=(store,id)=>verifiedUpdate(store,id,{archivedAt:nowISO()});
export const restoreArchivedRecord=(store,id)=>verifiedUpdate(store,id,{archivedAt:null});

export async function completeTaskOccurrence({checkRecord,issueRecord=null}) {
  const db=await openLifeHomeDB(),names=[STORE_NAMES.TASK_OCCURRENCES,STORE_NAMES.CHECK_RECORDS,...(issueRecord?[STORE_NAMES.ISSUES]:[])],tx=db.transaction(names,"readwrite"),done=transactionToPromise(tx),os=tx.objectStore(STORE_NAMES.TASK_OCCURRENCES),cs=tx.objectStore(STORE_NAMES.CHECK_RECORDS),occ=await requestToPromise(os.get(checkRecord.taskOccurrenceId));
  if(!occ){tx.abort();throw new LifeHomeDBError("OCCURRENCE_NOT_FOUND","Task occurrence not found.");} if(occ.completionRecordId){tx.abort();throw new LifeHomeDBError("ALREADY_COMPLETED","Task occurrence is already completed.");}
  const check=prep(checkRecord); let issue=null;
  if(check.result==="action_needed"){if(!issueRecord){tx.abort();throw new LifeHomeDBError("ISSUE_REQUIRED","An issue is required for action_needed.");} issue=prep({...issueRecord,originatingCheckRecordId:check.id,relatedCheckRecordIds:[...new Set([...(issueRecord.relatedCheckRecordIds||[]),check.id])]});check.hasIssue=true;check.issueIds=[...new Set([...(check.issueIds||[]),issue.id])];await requestToPromise(tx.objectStore(STORE_NAMES.ISSUES).add(issue));}
  await requestToPromise(cs.add(check)); const completed={...occ,status:check.result==="not_applicable"?"not_applicable":"completed",completionRecordId:check.id,completedAt:check.completedAt,revision:(occ.revision||0)+1,updatedAt:nowISO()};await requestToPromise(os.put(completed));await done;
  return {checkRecord:await getRecord(STORE_NAMES.CHECK_RECORDS,check.id),taskOccurrence:await getRecord(STORE_NAMES.TASK_OCCURRENCES,occ.id),issueRecord:issue?await getRecord(STORE_NAMES.ISSUES,issue.id):null};
}

export async function runStorageHealthCheck(){const result={databaseName:DB_NAME,databaseVersion:DB_VERSION,checkedAt:nowISO(),status:"healthy",stores:{},errors:[]};try{const db=await openLifeHomeDB();for(const name of ALL_STORE_NAMES){if(!db.objectStoreNames.contains(name)){result.status="unhealthy";result.errors.push(`Missing store: ${name}`);}else result.stores[name]=await countRecords(name);}if(!await getRecord(STORE_NAMES.PROPERTY,PRIMARY_PROPERTY_ID)){result.status="unhealthy";result.errors.push("Primary property is missing.");}}catch(e){result.status="unavailable";result.errors.push(e.message);}try{await verifiedUpdate(STORE_NAMES.SETTINGS,"storage-health",{value:{lastCheckedAt:result.checkedAt,lastStatus:result.status,lastError:result.errors.join(" | ")||null}});}catch{}return result;}
export async function closeLifeHomeDB(){if(!dbPromise)return;try{(await dbPromise).close();}finally{dbPromise=null;}}
export async function deleteLifeHomeDB(){await closeLifeHomeDB();return new Promise((res,rej)=>{const r=indexedDB.deleteDatabase(DB_NAME);r.onsuccess=()=>res(true);r.onerror=()=>rej(new LifeHomeDBError("DATABASE_DELETE_FAILED","Life Home database could not be deleted.",r.error));r.onblocked=()=>rej(new LifeHomeDBError("DATABASE_DELETE_BLOCKED","Close Life Home in other tabs first."));});}
