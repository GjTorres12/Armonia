import{F as Ne,L as be,x as Le,e as Pe,n as De,g as Me,$ as I,O as ve,i as ke,R as Ue,r as X,W as xe}from"./index.esm-D2GXD7mC.js";var z="@firebase/ai",Y="3.1.0";/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const D="AI",Ge="global",re="firebasevertexai.googleapis.com",x="v1beta",Z=Y,Fe="gl-js",He="hybrid",$e=180*1e3,Ve="gemini-3.5-flash-lite";/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class l extends Ne{constructor(e,t,s){const o=D,i=`${o}/${e}`,a=`${o}: ${t} (${i})`;super(e,a),this.code=e,this.customErrorData=s,Error.captureStackTrace&&Error.captureStackTrace(this,l),Object.setPrototypeOf(this,l.prototype),this.toString=()=>a}}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ee=["user","model","function","system"],$t={HARM_CATEGORY_HATE_SPEECH:"HARM_CATEGORY_HATE_SPEECH",HARM_CATEGORY_SEXUALLY_EXPLICIT:"HARM_CATEGORY_SEXUALLY_EXPLICIT",HARM_CATEGORY_HARASSMENT:"HARM_CATEGORY_HARASSMENT",HARM_CATEGORY_DANGEROUS_CONTENT:"HARM_CATEGORY_DANGEROUS_CONTENT"},Vt={BLOCK_LOW_AND_ABOVE:"BLOCK_LOW_AND_ABOVE",BLOCK_MEDIUM_AND_ABOVE:"BLOCK_MEDIUM_AND_ABOVE",BLOCK_ONLY_HIGH:"BLOCK_ONLY_HIGH",BLOCK_NONE:"BLOCK_NONE",OFF:"OFF"},Bt={SEVERITY:"SEVERITY",PROBABILITY:"PROBABILITY"},Yt={NEGLIGIBLE:"NEGLIGIBLE",LOW:"LOW",MEDIUM:"MEDIUM",HIGH:"HIGH"},ce={HARM_SEVERITY_NEGLIGIBLE:"HARM_SEVERITY_NEGLIGIBLE",HARM_SEVERITY_LOW:"HARM_SEVERITY_LOW",HARM_SEVERITY_MEDIUM:"HARM_SEVERITY_MEDIUM",HARM_SEVERITY_HIGH:"HARM_SEVERITY_HIGH",HARM_SEVERITY_UNSUPPORTED:"HARM_SEVERITY_UNSUPPORTED"},Wt={SAFETY:"SAFETY",OTHER:"OTHER",BLOCKLIST:"BLOCKLIST",PROHIBITED_CONTENT:"PROHIBITED_CONTENT"},g={STOP:"STOP",MAX_TOKENS:"MAX_TOKENS",SAFETY:"SAFETY",RECITATION:"RECITATION",OTHER:"OTHER",BLOCKLIST:"BLOCKLIST",PROHIBITED_CONTENT:"PROHIBITED_CONTENT",SPII:"SPII",MALFORMED_FUNCTION_CALL:"MALFORMED_FUNCTION_CALL",IMAGE_SAFETY:"IMAGE_SAFETY",IMAGE_PROHIBITED_CONTENT:"IMAGE_PROHIBITED_CONTENT",IMAGE_OTHER:"IMAGE_OTHER",NO_IMAGE:"NO_IMAGE",IMAGE_RECITATION:"IMAGE_RECITATION",LANGUAGE:"LANGUAGE",UNEXPECTED_TOOL_CALL:"UNEXPECTED_TOOL_CALL",TOO_MANY_TOOL_CALLS:"TOO_MANY_TOOL_CALLS",MISSING_THOUGHT_SIGNATURE:"MISSING_THOUGHT_SIGNATURE",MALFORMED_RESPONSE:"MALFORMED_RESPONSE"},jt={SQUARE_1x1:"1:1",PORTRAIT_9x16:"9:16",LANDSCAPE_16x9:"16:9",PORTRAIT_3x4:"3:4",LANDSCAPE_4x3:"4:3",PORTRAIT_2x3:"2:3",LANDSCAPE_3x2:"3:2",PORTRAIT_4x5:"4:5",LANDSCAPE_5x4:"5:4",PORTRAIT_1x4:"1:4",LANDSCAPE_4x1:"4:1",PORTRAIT_1x8:"1:8",LANDSCAPE_8x1:"8:1",ULTRAWIDE_21x9:"21:9"},qt={SIZE_512:"512",SIZE_1K:"1K",SIZE_2K:"2K",SIZE_4K:"4K"},Jt={AUTO:"AUTO",ANY:"ANY",NONE:"NONE"},Kt={MODALITY_UNSPECIFIED:"MODALITY_UNSPECIFIED",TEXT:"TEXT",IMAGE:"IMAGE",VIDEO:"VIDEO",AUDIO:"AUDIO",DOCUMENT:"DOCUMENT"},Qt={TEXT:"TEXT",IMAGE:"IMAGE",AUDIO:"AUDIO"},O={PREFER_ON_DEVICE:"prefer_on_device",ONLY_ON_DEVICE:"only_on_device",ONLY_IN_CLOUD:"only_in_cloud",PREFER_IN_CLOUD:"prefer_in_cloud"},A={ON_DEVICE:"on_device",IN_CLOUD:"in_cloud"},Xt={UNSPECIFIED:"OUTCOME_UNSPECIFIED",OK:"OUTCOME_OK",FAILED:"OUTCOME_FAILED",DEADLINE_EXCEEDED:"OUTCOME_DEADLINE_EXCEEDED"},zt={UNSPECIFIED:"LANGUAGE_UNSPECIFIED",PYTHON:"PYTHON"},Zt={MINIMAL:"MINIMAL",LOW:"LOW",MEDIUM:"MEDIUM",HIGH:"HIGH"};/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const en={URL_RETRIEVAL_STATUS_UNSPECIFIED:"URL_RETRIEVAL_STATUS_UNSPECIFIED",URL_RETRIEVAL_STATUS_SUCCESS:"URL_RETRIEVAL_STATUS_SUCCESS",URL_RETRIEVAL_STATUS_ERROR:"URL_RETRIEVAL_STATUS_ERROR",URL_RETRIEVAL_STATUS_PAYWALL:"URL_RETRIEVAL_STATUS_PAYWALL",URL_RETRIEVAL_STATUS_UNSAFE:"URL_RETRIEVAL_STATUS_UNSAFE"},b={SERVER_CONTENT:"serverContent",TOOL_CALL:"toolCall",TOOL_CALL_CANCELLATION:"toolCallCancellation",GOING_AWAY_NOTICE:"goingAwayNotice",SESSION_RESUMPTION_UPDATE:"sessionResumptionUpdate"};/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const u={ERROR:"error",REQUEST_ERROR:"request-error",RESPONSE_ERROR:"response-error",FETCH_ERROR:"fetch-error",SESSION_CLOSED:"session-closed",INVALID_CONTENT:"invalid-content",API_NOT_ENABLED:"api-not-enabled",ALREADY_INITIALIZED:"already-initialized",INVALID_SCHEMA:"invalid-schema",NO_API_KEY:"no-api-key",NO_APP_ID:"no-app-id",NO_MODEL:"no-model",NO_PROJECT_ID:"no-project-id",PARSE_FAILED:"parse-failed",UNSUPPORTED:"unsupported"};/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const w={STRING:"string",NUMBER:"number",INTEGER:"integer",BOOLEAN:"boolean",ARRAY:"array",OBJECT:"object"};/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const y={AGENT_PLATFORM:"AGENT_PLATFORM",GOOGLE_AI:"GOOGLE_AI"};/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class le{constructor(e){this.backendType=e}}class W extends le{constructor(){super(y.GOOGLE_AI)}_getModelPath(e,t){return`/${x}/projects/${e}/${t}`}_getTemplatePath(e,t){return`/${x}/projects/${e}/templates/${t}`}}class G extends le{constructor(e){super(y.AGENT_PLATFORM),this.location=Ge,e&&(this.location=e)}_getModelPath(e,t){return`/${x}/projects/${e}/locations/${this.location}/${t}`}_getTemplatePath(e,t){return`/${x}/projects/${e}/locations/${this.location}/templates/${t}`}}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Be(n){if(n instanceof W)return`${D}/googleai`;if(n instanceof G)return`${D}/agentplatform/${n.location}`;throw new l(u.ERROR,`Invalid backend: ${JSON.stringify(n.backendType)}`)}function Ye(n){const e=n.split("/");if(e[0]!==D)throw new l(u.ERROR,`Invalid instance identifier, unknown prefix '${e[0]}'`);switch(e[1]){case"agentplatform":const s=e[2];if(!s)throw new l(u.ERROR,`Invalid instance identifier, unknown location '${n}'`);return new G(s);case"googleai":return new W;default:throw new l(u.ERROR,`Invalid instance identifier string: '${n}'`)}}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const h=new be("@firebase/ai");var T;(function(n){n.UNAVAILABLE="unavailable",n.DOWNLOADABLE="downloadable",n.DOWNLOADING="downloading",n.AVAILABLE="available"})(T||(T={}));/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ue={type:"text",languages:["en"]},H=[ue,{type:"image"}],$=[ue];class S{constructor(e,t,s){this.languageModelProvider=e,this.mode=t,this.downloadPromise=null,this.onDeviceParams={createOptions:{expectedInputs:H,expectedOutputs:$}},s&&(this.onDeviceParams=s,this.onDeviceParams.createOptions?(this.onDeviceParams.createOptions.expectedInputs||(this.onDeviceParams.createOptions.expectedInputs=H),this.onDeviceParams.createOptions.expectedOutputs||(this.onDeviceParams.createOptions.expectedOutputs=$)):this.onDeviceParams.createOptions={expectedInputs:H,expectedOutputs:$})}async isAvailable(e){var s;if(!this.mode)return h.debug("On-device inference unavailable because mode is undefined."),!1;if(this.mode===O.ONLY_IN_CLOUD)return h.debug('On-device inference unavailable because mode is "only_in_cloud".'),!1;const t=await((s=this.languageModelProvider)==null?void 0:s.availability(this.onDeviceParams.createOptions));if(this.mode===O.ONLY_ON_DEVICE){if(t===T.UNAVAILABLE)throw new l(u.API_NOT_ENABLED,"Local LanguageModel API not available in this environment.");if(t===T.DOWNLOADABLE||t===T.DOWNLOADING){h.debug("Waiting for download of LanguageModel to complete.");try{await this.downloadPromise}catch(o){throw new l(u.ERROR,o.message)}return!0}return!0}return t!==T.AVAILABLE?(h.debug(`On-device inference unavailable because availability is "${t}".`),!1):S.isOnDeviceRequest(e)?!0:(h.debug("On-device inference unavailable because request is incompatible."),!1)}async generateContent(e){const t=await this.createSession(),s=await Promise.all(e.contents.map(S.toLanguageModelMessage)),o=await t.prompt(s,this.onDeviceParams.promptOptions);return S.toResponse(o)}async generateContentStream(e){const t=await this.createSession(),s=await Promise.all(e.contents.map(S.toLanguageModelMessage)),o=t.promptStreaming(s,this.onDeviceParams.promptOptions);return S.toStreamResponse(o)}async countTokens(e){throw new l(u.REQUEST_ERROR,"Count Tokens is not yet available for on-device model.")}static isOnDeviceRequest(e){if(e.contents.length===0)return h.debug("Empty prompt rejected for on-device inference."),!1;for(const t of e.contents){if(t.parts.some(s=>"functionResponse"in s))return h.debug("Content with a function response part rejected for on-device inference."),!1;for(const s of t.parts)if("inlineData"in s&&s.inlineData&&S.SUPPORTED_MIME_TYPES.indexOf(s.inlineData.mimeType)===-1)return h.debug(`Unsupported mime type "${s.inlineData.mimeType}" rejected for on-device inference.`),!1}return!0}async downloadIfAvailable(e){var s;const t=await((s=this.languageModelProvider)==null?void 0:s.availability(this.onDeviceParams.createOptions));return(t===T.DOWNLOADABLE||t===T.DOWNLOADING)&&this.download(e),t}download(e){var s;if(this.downloadPromise)return;const t={...this.onDeviceParams.createOptions};t&&!t.monitor&&e&&(t.monitor=o=>{o.addEventListener("downloadprogress",i=>{e(i.loaded)})}),this.downloadPromise=(s=this.languageModelProvider)==null?void 0:s.create(t).finally(()=>{this.downloadPromise=null})}static async toLanguageModelMessage(e){const t=await Promise.all(e.parts.map(S.toLanguageModelMessageContent));return{role:S.toLanguageModelMessageRole(e.role),content:t}}static async toLanguageModelMessageContent(e){if("text"in e&&typeof e.text=="string")return{type:"text",value:e.text};if("inlineData"in e&&e.inlineData){const s=await(await fetch(`data:${e.inlineData.mimeType};base64,${e.inlineData.data}`)).blob();return{type:"image",value:await createImageBitmap(s)}}throw new l(u.REQUEST_ERROR,"Processing of this Part type is not currently supported.")}static toLanguageModelMessageRole(e){return e==="model"?"assistant":"user"}async createSession(){if(!this.languageModelProvider)throw new l(u.UNSUPPORTED,"Chrome AI requested for unsupported browser version.");const e=await this.languageModelProvider.create(this.onDeviceParams.createOptions);return this.oldSession&&this.oldSession.destroy(),this.oldSession=e,e}static toResponse(e){return{json:async()=>({candidates:[{content:{parts:[{text:e}]}}]})}}static toStreamResponse(e){const t=new TextEncoder;return{body:e.pipeThrough(new TransformStream({transform(s,o){const i=JSON.stringify({candidates:[{content:{role:"model",parts:[{text:s}]}}]});o.enqueue(t.encode(`data: ${i}

`))}}))}}}S.SUPPORTED_MIME_TYPES=["image/jpeg","image/png"];function We(n,e,t){const o=(e||xe()).LanguageModel;if(o&&n)return new S(o,n,t)}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class je{constructor(e,t,s,o,i){this.app=e,this.backend=t,this.chromeAdapterFactory=i;const a=o==null?void 0:o.getImmediate({optional:!0}),r=s==null?void 0:s.getImmediate({optional:!0});this.auth=r||null,this.appCheck=a||null}_delete(){return Promise.resolve()}set options(e){this._options=e}get options(){return this._options}}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function qe(n,{instanceIdentifier:e}){if(!e)throw new l(u.ERROR,"AIService instance identifier is undefined.");const t=Ye(e),s=n.getProvider("app").getImmediate(),o=n.getProvider("auth-internal"),i=n.getProvider("app-check-internal");return new je(s,t,o,i,We)}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function de(n){var t,s,o,i,a,r,c;if((s=(t=n.app)==null?void 0:t.options)!=null&&s.apiKey)if((i=(o=n.app)==null?void 0:o.options)!=null&&i.projectId){if(!((r=(a=n.app)==null?void 0:a.options)!=null&&r.appId))throw new l(u.NO_APP_ID,'The "appId" field is empty in the local Firebase config. Firebase AI requires this field to contain a valid app ID.')}else throw new l(u.NO_PROJECT_ID,'The "projectId" field is empty in the local Firebase config. Firebase AI requires this field to contain a valid project ID.');else throw new l(u.NO_API_KEY,'The "apiKey" field is empty in the local Firebase config. Firebase AI requires this field to contain a valid API key.');const e={apiKey:n.app.options.apiKey,project:n.app.options.projectId,appId:n.app.options.appId,automaticDataCollectionEnabled:n.app.automaticDataCollectionEnabled,backend:n.backend};if(Me(n.app)&&n.app.settings.appCheckToken){const d=n.app.settings.appCheckToken;e.getAppCheckToken=()=>Promise.resolve({token:d})}else n.appCheck&&((c=n.options)!=null&&c.useLimitedUseAppCheckTokens?e.getAppCheckToken=()=>n.appCheck.getLimitedUseToken():e.getAppCheckToken=()=>n.appCheck.getToken());return n.auth&&(e.getAuthToken=()=>n.auth.getToken()),e}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class P{constructor(e,t){this._apiSettings=de(e),this.model=P.normalizeModelName(t,this._apiSettings.backend.backendType)}static normalizeModelName(e,t){return t===y.GOOGLE_AI?P.normalizeGoogleAIModelName(e):P.normalizeVertexAIModelName(e)}static normalizeGoogleAIModelName(e){return`models/${e}`}static normalizeVertexAIModelName(e){let t;return e.includes("/")?e.startsWith("models/")?t=`publishers/google/${e}`:t=e:t=`publishers/google/models/${e}`,t}}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Je="Timeout has expired.",V="AbortError";class Ke{constructor(e){this.params=e}toString(){const e=new URL(this.baseUrl);return e.pathname=this.pathname,e.search=this.queryParams.toString(),e.toString()}get pathname(){return this.params.templateId?`${this.params.apiSettings.backend._getTemplatePath(this.params.apiSettings.project,this.params.templateId)}:${this.params.task}`:`${this.params.apiSettings.backend._getModelPath(this.params.apiSettings.project,this.params.model)}:${this.params.task}`}get baseUrl(){var e;return((e=this.params.singleRequestOptions)==null?void 0:e.baseUrl)??`https://${re}`}get queryParams(){const e=new URLSearchParams;return this.params.stream&&e.set("alt","sse"),e}}class Qe{constructor(e){this.apiSettings=e}toString(){const e=new URL(`wss://${re}`);e.pathname=this.pathname;const t=new URLSearchParams;return t.set("key",this.apiSettings.apiKey),e.search=t.toString(),e.toString()}get pathname(){return this.apiSettings.backend instanceof G?`ws/google.firebase.vertexai.v1beta.LlmBidiService/BidiGenerateContent/locations/${this.apiSettings.backend.location}`:"ws/google.firebase.vertexai.v1beta.GenerativeService/BidiGenerateContent"}}function Xe(n){const e=[];return e.push(`${Fe}/${Z}`),e.push(`fire/${Z}`),(n.params.apiSettings.inferenceMode===O.PREFER_ON_DEVICE||n.params.apiSettings.inferenceMode===O.PREFER_IN_CLOUD)&&e.push(He),e.join(" ")}async function ze(n){const e=new Headers;if(e.append("Content-Type","application/json"),e.append("x-goog-api-client",Xe(n)),e.append("x-goog-api-key",n.params.apiSettings.apiKey),n.params.apiSettings.automaticDataCollectionEnabled&&e.append("X-Firebase-Appid",n.params.apiSettings.appId),n.params.apiSettings.getAppCheckToken){const t=await n.params.apiSettings.getAppCheckToken();t&&(e.append("X-Firebase-AppCheck",t.token),t.error&&h.warn(`Unable to obtain a valid App Check token: ${t.error.message}`))}if(n.params.apiSettings.getAuthToken){const t=await n.params.apiSettings.getAuthToken();t&&e.append("Authorization",`Firebase ${t.accessToken}`)}return e}async function v(n,e){var d,f;const t=new Ke(n);let s;const o=(d=n.singleRequestOptions)==null?void 0:d.signal,i=((f=n.singleRequestOptions)==null?void 0:f.timeout)!=null&&n.singleRequestOptions.timeout>=0?n.singleRequestOptions.timeout:$e,a=new AbortController,r=setTimeout(()=>{a.abort(new DOMException(Je,V)),h.debug(`Aborting request to ${t} due to timeout (${i}ms)`)},i),c=AbortSignal.any(o?[o,a.signal]:[a.signal]);if(o&&o.aborted)throw clearTimeout(r),new DOMException(o.reason??"Aborted externally before fetch",V);try{const p={method:"POST",headers:await ze(t),signal:c,body:e};if(s=await fetch(t.toString(),p),!s.ok){let R="",m;try{const E=await s.json();R=E.error.message,E.error.details&&(R+=` ${JSON.stringify(E.error.details)}`,m=E.error.details)}catch{}throw s.status===403&&m&&m.some(E=>E.reason==="SERVICE_DISABLED")&&m.some(E=>{var K,Q;return(Q=(K=E.links)==null?void 0:K[0])==null?void 0:Q.description.includes("Google developers console API activation")})?new l(u.API_NOT_ENABLED,`The Firebase AI SDK requires the Firebase AI API ('firebasevertexai.googleapis.com') to be enabled in your Firebase project. Enable this API by visiting the Firebase Console at https://console.firebase.google.com/project/${t.params.apiSettings.project}/ailogic/ and clicking "Get started". If you enabled this API recently, wait a few minutes for the action to propagate to our systems and then retry.`,{status:s.status,statusText:s.statusText,errorDetails:m}):new l(u.FETCH_ERROR,`Error fetching from ${t}: [${s.status} ${s.statusText}] ${R}`,{status:s.status,statusText:s.statusText,errorDetails:m})}}catch(p){let R=p;throw p.code!==u.FETCH_ERROR&&p.code!==u.API_NOT_ENABLED&&p instanceof Error&&p.name!==V&&(R=new l(u.ERROR,`Error fetching from ${t.toString()}: ${p.message}`),R.stack=p.stack),R}finally{clearTimeout(r)}return s}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function U(n){if(n.candidates&&n.candidates.length>0){if(n.candidates.length>1&&h.warn(`This response had ${n.candidates.length} candidates. Returning text from the first candidate only. Access response.candidates directly to use the other candidates.`),he(n.candidates[0]))throw new l(u.RESPONSE_ERROR,`Response error: ${C(n)}. Response body stored in error.response`,{response:n});return!0}else return!1}function _(n){return"type"in n&&n.type?n:n.text!==void 0?{...n,type:"text"}:n.inlineData!==void 0?{...n,type:"inlineData"}:n.functionCall!==void 0?{...n,type:"functionCall"}:n.functionResponse!==void 0?{...n,type:"functionResponse"}:n.fileData!==void 0?{...n,type:"fileData"}:n.executableCode!==void 0?{...n,type:"executableCode"}:n.codeExecutionResult!==void 0?{...n,type:"codeExecutionResult"}:n}function M(n,e=A.IN_CLOUD){var s,o;if((s=n.candidates)!=null&&s[0]&&!n.candidates[0].hasOwnProperty("index")&&(n.candidates[0].index=0),n.candidates)for(const i of n.candidates)(o=i.content)!=null&&o.parts&&(i.content.parts=i.content.parts.map(_));const t=Ze(n);return t.inferenceSource=e,t}function Ze(n){return n.text=()=>{if(U(n))return te(n,e=>!("thought"in e&&e.thought));if(n.promptFeedback)throw new l(u.RESPONSE_ERROR,`Text not available. ${C(n)}`,{response:n});return""},n.thoughtSummary=()=>{if(U(n)){const e=te(n,t=>!!("thought"in t&&t.thought));return e===""?void 0:e}else if(n.promptFeedback)throw new l(u.RESPONSE_ERROR,`Thought summary not available. ${C(n)}`,{response:n})},n.inlineDataParts=()=>{if(U(n))return et(n);if(n.promptFeedback)throw new l(u.RESPONSE_ERROR,`Data not available. ${C(n)}`,{response:n})},n.functionCalls=()=>{if(U(n))return pe(n);if(n.promptFeedback)throw new l(u.RESPONSE_ERROR,`Function call not available. ${C(n)}`,{response:n})},n}function te(n,e){var s,o,i,a;const t=[];if((o=(s=n.candidates)==null?void 0:s[0].content)!=null&&o.parts)for(const r of(a=(i=n.candidates)==null?void 0:i[0].content)==null?void 0:a.parts){const c=_(r);c.type==="text"&&e(c)&&t.push(c.text)}return t.length>0?t.join(""):""}function pe(n){var t,s,o,i;if(!n)return;const e=[];if((s=(t=n.candidates)==null?void 0:t[0].content)!=null&&s.parts)for(const a of(i=(o=n.candidates)==null?void 0:o[0].content)==null?void 0:i.parts){const r=_(a);r.type==="functionCall"&&e.push(r.functionCall)}if(e.length>0)return e}function et(n){var t,s,o,i;const e=[];if((s=(t=n.candidates)==null?void 0:t[0].content)!=null&&s.parts)for(const a of(i=(o=n.candidates)==null?void 0:o[0].content)==null?void 0:i.parts){const r=_(a);r.type==="inlineData"&&e.push(r)}if(e.length>0)return e}const tt=[g.RECITATION,g.SAFETY,g.BLOCKLIST,g.PROHIBITED_CONTENT,g.SPII,g.MALFORMED_FUNCTION_CALL,g.IMAGE_SAFETY,g.IMAGE_PROHIBITED_CONTENT,g.IMAGE_OTHER,g.NO_IMAGE,g.IMAGE_RECITATION,g.LANGUAGE,g.UNEXPECTED_TOOL_CALL,g.TOO_MANY_TOOL_CALLS,g.MISSING_THOUGHT_SIGNATURE,g.MALFORMED_RESPONSE];function he(n){return!!n.finishReason&&tt.some(e=>e===n.finishReason)}function C(n){var t,s,o;let e="";if((!n.candidates||n.candidates.length===0)&&n.promptFeedback)e+="Response was blocked",(t=n.promptFeedback)!=null&&t.blockReason&&(e+=` due to ${n.promptFeedback.blockReason}`),(s=n.promptFeedback)!=null&&s.blockReasonMessage&&(e+=`: ${n.promptFeedback.blockReasonMessage}`);else if((o=n.candidates)!=null&&o[0]){const i=n.candidates[0];he(i)&&(e+=`Candidate was blocked due to ${i.finishReason}`,i.finishMessage&&(e+=`: ${i.finishMessage}`))}return e}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function F(n){if(n!=null){if(typeof n=="string")return{role:"system",parts:[{type:"text",text:n}]};if(n.type==="text"||"text"in n&&typeof n.text=="string")return{role:"system",parts:[I(_(n))]};if(n.parts){const e=n.parts.map(t=>I(_(t)));return n.role?{...n,parts:e}:{role:"system",parts:e}}}}function L(n){let e=[];if(typeof n=="string")e=[{type:"text",text:n}];else for(const t of n)typeof t=="string"?e.push({type:"text",text:t}):e.push(I(_(t)));return nt(e)}function nt(n){const e={role:"user",parts:[]};let t=!1,s=!1;for(const o of n)o.type==="functionResponse"||"functionResponse"in o?s=!0:t=!0,e.parts.push(o);if(t&&s)throw new l(u.INVALID_CONTENT,"Within a single message, FunctionResponse cannot be mixed with other type of Part in the request for sending chat message.");if(!t&&!s)throw new l(u.INVALID_CONTENT,"No Content is provided for sending chat message.");return e}function B(n){let e;if(n.contents){const t=n;e={...t,contents:t.contents.map(s=>({...s,parts:s.parts?s.parts.map(_):[]}))}}else e={contents:[L(n)]};return n.systemInstruction&&(e.systemInstruction=F(n.systemInstruction)),e}function fe(n){return n.parts&&Array.isArray(n.parts)?{...n,parts:n.parts.map(j)}:n}function j(n){let e;if("type"in n){const{type:t,...s}=n;e=s}else e=n;return e.functionResponse&&(e={...e,functionResponse:fe(e.functionResponse)}),e}function k(n){return n.parts?{...n,parts:n.parts.map(j)}:n}function q(n){return n==null||typeof n=="string"?n:"parts"in n&&Array.isArray(n.parts)?k(n):j(n)}function me(n){const e={...n};return e.contents&&(e.contents=e.contents.map(k)),e.systemInstruction&&(e.systemInstruction=q(e.systemInstruction)),e}function st(n){const e={...n};return e.contents&&(e.contents=e.contents.map(k)),e.systemInstruction&&(e.systemInstruction=q(e.systemInstruction)),e}function Ee(n){const e={...n};return e.history&&Array.isArray(e.history)&&(e.history=e.history.map(k)),e}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ge(n){var e,t;if((e=n.safetySettings)==null||e.forEach(s=>{if(s.method)throw new l(u.UNSUPPORTED,"SafetySetting.method is not supported in the the Gemini Developer API. Please remove this property.")}),(t=n.generationConfig)!=null&&t.topK){const s=Math.round(n.generationConfig.topK);s!==n.generationConfig.topK&&(h.warn("topK in GenerationConfig has been rounded to the nearest integer to match the format for requests to the Gemini Developer API."),n.generationConfig.topK=s)}return n}function J(n){return{candidates:n.candidates?it(n.candidates):void 0,promptFeedback:n.promptFeedback?at(n.promptFeedback):void 0,usageMetadata:n.usageMetadata}}function ot(n,e){return{generateContentRequest:{model:e,...n}}}function it(n){const e=[];let t;return e&&n.forEach(s=>{var a,r;let o;if(s.citationMetadata&&(o={citations:s.citationMetadata.citationSources}),s.safetyRatings&&(t=s.safetyRatings.map(c=>({...c,severity:c.severity??ce.HARM_SEVERITY_UNSUPPORTED,probabilityScore:c.probabilityScore??0,severityScore:c.severityScore??0}))),(r=(a=s.content)==null?void 0:a.parts)!=null&&r.some(c=>"videoMetadata"in c&&c.videoMetadata))throw new l(u.UNSUPPORTED,"Part.videoMetadata is not supported in the Gemini Developer API. Please remove this property.");const i={index:s.index,content:s.content,finishReason:s.finishReason,finishMessage:s.finishMessage,safetyRatings:t,citationMetadata:o,groundingMetadata:s.groundingMetadata,urlContextMetadata:s.urlContextMetadata};e.push(i)}),e}function at(n){const e=[];return(n.safetyRatings??[]).forEach(s=>{e.push({category:s.category,probability:s.probability,severity:s.severity??ce.HARM_SEVERITY_UNSUPPORTED,probabilityScore:s.probabilityScore??0,severityScore:s.severityScore??0,blocked:s.blocked})}),{blockReason:n.blockReason,safetyRatings:e,blockReasonMessage:n.blockReasonMessage}}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ne=/^data\: (.*)(?:\n\n|\r\r|\r\n\r\n)/;async function Re(n,e,t){const s=n.body.pipeThrough(new TextDecoderStream("utf8",{fatal:!0})),o=ut(s),[i,a]=o.tee(),{response:r,firstValue:c}=await rt(a,e,t);return{stream:lt(i,e,t),response:r,firstValue:c}}async function rt(n,e,t){const[s,o]=n.tee(),i=s.getReader(),{value:a}=await i.read();return{firstValue:a,response:ct(o,e,t)}}async function ct(n,e,t){const s=[],o=n.getReader();for(;;){const{done:i,value:a}=await o.read();if(i){let r=dt(s);return e.backend.backendType===y.GOOGLE_AI&&(r=J(r)),M(r,t)}s.push(a)}}async function*lt(n,e,t){var o,i;const s=n.getReader();for(;;){const{value:a,done:r}=await s.read();if(r)break;let c;e.backend.backendType===y.GOOGLE_AI?c=M(J(a),t):c=M(a,t);const d=(o=c.candidates)==null?void 0:o[0];!((i=d==null?void 0:d.content)!=null&&i.parts)&&!(d!=null&&d.finishReason)&&!(d!=null&&d.citationMetadata)&&!(d!=null&&d.urlContextMetadata)||(yield c)}}function ut(n){const e=n.getReader();return new ReadableStream({start(s){let o="";return i();function i(){return e.read().then(({value:a,done:r})=>{if(r){if(o.trim()){s.error(new l(u.PARSE_FAILED,"Failed to parse stream"));return}s.close();return}o+=a;let c=o.match(ne),d;for(;c;){try{d=JSON.parse(c[1])}catch{s.error(new l(u.PARSE_FAILED,`Error parsing JSON response: "${c[1]}`));return}s.enqueue(d),o=o.substring(c[0].length),c=o.match(ne)}return i()})}}})}function dt(n){const e=n[n.length-1],t={promptFeedback:e==null?void 0:e.promptFeedback};for(const s of n)if(s.candidates)for(const o of s.candidates){const i=o.index||0;t.candidates||(t.candidates=[]),t.candidates[i]||(t.candidates[i]={index:o.index}),t.candidates[i].citationMetadata=o.citationMetadata,t.candidates[i].finishReason=o.finishReason,t.candidates[i].finishMessage=o.finishMessage,t.candidates[i].safetyRatings=o.safetyRatings,t.candidates[i].groundingMetadata=o.groundingMetadata;const a=o.urlContextMetadata;if(typeof a=="object"&&a!==null&&Object.keys(a).length>0&&(t.candidates[i].urlContextMetadata=a),o.content){if(!o.content.parts)continue;t.candidates[i].content||(t.candidates[i].content={role:o.content.role||"user",parts:[]});for(const r of o.content.parts){if("text"in r&&r.text==="")continue;if(Object.keys(r).length===0)throw new l(u.INVALID_CONTENT,"Part should have at least one property, but there are none. This is likely caused by a malformed response from the backend.");const c=_({...r});Object.keys(c).length>0&&t.candidates[i].content.parts.push(c)}}}return t}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const pt=[u.FETCH_ERROR,u.ERROR,u.API_NOT_ENABLED];async function Se(n,e,t,s){if(!e)return{response:await s(),inferenceSource:A.IN_CLOUD};switch(e.mode){case O.ONLY_ON_DEVICE:if(await e.isAvailable(n))return{response:await t(),inferenceSource:A.ON_DEVICE};throw new l(u.UNSUPPORTED,"Inference mode is ONLY_ON_DEVICE, but an on-device model is not available.");case O.ONLY_IN_CLOUD:return{response:await s(),inferenceSource:A.IN_CLOUD};case O.PREFER_IN_CLOUD:try{return{response:await s(),inferenceSource:A.IN_CLOUD}}catch(o){if(o instanceof l&&pt.includes(o.code)&&await e.isAvailable(n))return{response:await t(),inferenceSource:A.ON_DEVICE};throw o}case O.PREFER_ON_DEVICE:return await e.isAvailable(n)?{response:await t(),inferenceSource:A.ON_DEVICE}:{response:await s(),inferenceSource:A.IN_CLOUD};default:throw new l(u.ERROR,`Unexpected infererence mode: ${e.mode}`)}}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function ht(n,e,t,s){return t=me(t),n.backend.backendType===y.GOOGLE_AI&&(t=ge(t)),v({task:"streamGenerateContent",model:e,apiSettings:n,stream:!0,singleRequestOptions:s},JSON.stringify(t))}async function Oe(n,e,t,s,o){const i=await Se(t,s,()=>s.generateContentStream(t),()=>ht(n,e,t,o));return Re(i.response,n,i.inferenceSource)}async function ft(n,e,t,s){return t=me(t),n.backend.backendType===y.GOOGLE_AI&&(t=ge(t)),v({model:e,task:"generateContent",apiSettings:n,stream:!1,singleRequestOptions:s},JSON.stringify(t))}async function _e(n,e,t,s){const o=Ee(t),i=await v({task:"templateGenerateContent",templateId:e,apiSettings:n,stream:!1,singleRequestOptions:s},JSON.stringify(o)),a=await Ae(i,n);return{response:M(a)}}async function Te(n,e,t,s){const o=Ee(t),i=await v({task:"templateStreamGenerateContent",templateId:e,apiSettings:n,stream:!0,singleRequestOptions:s},JSON.stringify(o));return Re(i,n)}async function ye(n,e,t,s,o){const i=await Se(t,s,()=>s.generateContent(t),()=>ft(n,e,t,o)),a=await Ae(i.response,n);return{response:M(a,i.inferenceSource)}}async function Ae(n,e){const t=await n.json();return e.backend.backendType===y.GOOGLE_AI?J(t):t}/**
 * @license
 * Copyright 2026 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const se="SILENT_ERROR",oe=10;class Ie{constructor(e,t,s){this.params=t,this.requestOptions=s,this._history=[],this._sendPromise=Promise.resolve(),this._apiSettings=e}async getHistory(){return await this._sendPromise,I(this._history).map(e=>({...e,parts:e.parts?e.parts.map(_):[]}))}async _sendMessage(e,t){let s={};await this._sendPromise;const o=[];return this._sendPromise=this._sendPromise.then(async()=>{var c,d,f;let i,a=0;const r=((c=this.requestOptions)==null?void 0:c.maxSequentialFunctionCalls)??oe;do{let p;if(i){a++;const E=await this._callFunctionsAsNeeded(i);p=L(E)}else p=L(e);const R=this._formatRequest(p,[...o]);o.push(p);const m=await this._callGenerateContent(R,t);if(m)if(s=m,i=this._getCallableFunctionCalls(m.response),m.response.candidates&&m.response.candidates.length>0){const E={parts:((d=m.response.candidates)==null?void 0:d[0].content.parts)||[],role:((f=m.response.candidates)==null?void 0:f[0].content.role)||"model"};o.push(I(E))}else{const E=C(m.response);E&&h.warn(`sendMessage() was unsuccessful. ${E}. Inspect response object for details.`)}else i=void 0}while(i&&a<r);i&&a>=r&&h.warn(`Automatic function calling exceeded the limit of ${r} function calls. Returning last model response.`)}),await this._sendPromise,this._history=this._history.concat(o),s}async _sendMessageStream(e,t){await this._sendPromise;const s=[],i=(async()=>{var f;let a,r=0;const c=((f=this.requestOptions)==null?void 0:f.maxSequentialFunctionCalls)??oe;let d;do{let p;if(a){r++;const m=await this._callFunctionsAsNeeded(a);p=L(m)}else p=L(e);const R=this._formatRequest(p,[...s]);if(s.push(p),d=await this._callGenerateContentStream(R,t),a=this._getCallableFunctionCalls(d.firstValue),a&&d.firstValue&&d.firstValue.candidates&&d.firstValue.candidates.length>0){const m={...d.firstValue.candidates[0].content};m.role||(m.role="model"),s.push(m)}}while(a&&r<c);return a&&r>=c&&h.warn(`Automatic function calling exceeded the limit of ${c} function calls. Returning last model response.`),{stream:d.stream,response:d.response}})();return this._sendPromise=this._sendPromise.then(async()=>i).catch(a=>{throw new Error(se)}).then(a=>a.response).then(a=>{if(a.candidates&&a.candidates.length>0){this._history=this._history.concat(s);const r={...a.candidates[0].content};r.role||(r.role="model"),this._history.push(I(r))}else{const r=C(a);r&&h.warn(`sendMessageStream() was unsuccessful. ${r}. Inspect response object for details.`)}}).catch(a=>{a.message!==se&&a.name!=="AbortError"&&h.error(a)}),i}_getCallableFunctionCalls(e){var o,i,a;const t=(i=(o=this.params)==null?void 0:o.tools)==null?void 0:i.find(r=>r.functionDeclarations);if(!(t!=null&&t.functionDeclarations))return;const s=pe(e);if(s){for(const r of s)if(!((a=t.functionDeclarations)==null?void 0:a.some(d=>d.name===r.name&&typeof d.functionReference=="function")))return;return s}}async _callFunctionsAsNeeded(e){var i,a;const t=[],s=[],o=(a=(i=this.params)==null?void 0:i.tools)==null?void 0:a.find(r=>r.functionDeclarations);if(o&&o.functionDeclarations){for(const c of e){const d=o.functionDeclarations.find(f=>f.name===c.name);if(d!=null&&d.functionReference){const f=Promise.resolve(d.functionReference(c.args)).catch(p=>{const R=new l(u.ERROR,`Error in user-defined function "${d.name}": ${p.message}`);throw R.stack=p.stack,R});t.push({name:c.name,id:c.id,results:f}),s.push(f)}}await Promise.all(s);const r=[];for(const{name:c,id:d,results:f}of t){const p={name:c,response:await f};d&&(p.id=d),r.push({type:"functionResponse",functionResponse:p})}return r}else throw new l(u.REQUEST_ERROR,'No function declarations were provided in "tools".')}}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const mt=["text","inlineData","functionCall","functionResponse","thought","thoughtSignature"],Et={user:["text","inlineData","functionResponse"],function:["functionResponse"],model:["text","functionCall","thought","thoughtSignature"],system:["text"]},ie={user:["model"],function:["model"],model:["user","function"],system:[]};function Ce(n){let e=null;for(const t of n){const{role:s,parts:o}=t;if(!e&&s!=="user")throw new l(u.INVALID_CONTENT,`First Content should be with role 'user', got ${s}`);if(!ee.includes(s))throw new l(u.INVALID_CONTENT,`Each item should include role field. Got ${s} but valid roles are: ${JSON.stringify(ee)}`);if(!Array.isArray(o))throw new l(u.INVALID_CONTENT,"Content should have 'parts' property with an array of Parts");if(o.length===0)throw new l(u.INVALID_CONTENT,"Each Content should have at least one part");const i={text:0,inlineData:0,functionCall:0,functionResponse:0,thought:0,thoughtSignature:0,fileData:0,executableCode:0,codeExecutionResult:0};for(const r of o){if(r.type)i[r.type]+=1;else for(const c of["text","inlineData","functionCall","functionResponse","fileData","executableCode","codeExecutionResult"])c in r&&(i[c]+=1);"thought"in r&&r.thought&&(i.thought+=1),"thoughtSignature"in r&&r.thoughtSignature&&(i.thoughtSignature+=1)}const a=Et[s];for(const r of mt)if(!a.includes(r)&&i[r]>0)throw new l(u.INVALID_CONTENT,`Content with role '${s}' can't contain '${r}' part`);if(e&&!ie[s].includes(e.role))throw new l(u.INVALID_CONTENT,`Content with role '${s}' can't follow '${e.role}'. Valid previous roles: ${JSON.stringify(ie)}`);e=t}}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class gt extends Ie{constructor(e,t,s,o,i){var a;super(e,o,i),this.model=t,this.chromeAdapter=s,this.params=o,this.requestOptions=i,o!=null&&o.history&&(Ce(o.history),this._history=I(o.history)),((a=this.params)==null?void 0:a.systemInstruction)!=null&&(this.params={...this.params,systemInstruction:F(this.params.systemInstruction)})}_formatRequest(e,t){var s,o,i,a,r;return{safetySettings:(s=this.params)==null?void 0:s.safetySettings,generationConfig:(o=this.params)==null?void 0:o.generationConfig,tools:(i=this.params)==null?void 0:i.tools,toolConfig:(a=this.params)==null?void 0:a.toolConfig,systemInstruction:(r=this.params)==null?void 0:r.systemInstruction,contents:[...this._history,...t,e]}}_callGenerateContent(e,t){return ye(this._apiSettings,this.model,e,this.chromeAdapter,{...this.requestOptions,...t})}_callGenerateContentStream(e,t){return Oe(this._apiSettings,this.model,e,this.chromeAdapter,{...this.requestOptions,...t})}async sendMessage(e,t){return this._sendMessage(e,t)}async sendMessageStream(e,t){return this._sendMessageStream(e,t)}}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Rt(n,e,t,s){t=st(t);let o="";if(n.backend.backendType===y.GOOGLE_AI){const a=ot(t,e);o=JSON.stringify(a)}else o=JSON.stringify(t);return(await v({model:e,task:"countTokens",apiSettings:n,stream:!1,singleRequestOptions:s},o)).json()}async function St(n,e,t,s,o){if((s==null?void 0:s.mode)===O.ONLY_ON_DEVICE)throw new l(u.UNSUPPORTED,"countTokens() is not supported for on-device models.");return Rt(n,e,t,o)}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ot extends P{constructor(e,t,s,o){super(e,t.model),this.chromeAdapter=o,this.generationConfig=t.generationConfig||{},_t(this.generationConfig),this.safetySettings=t.safetySettings||[],this.tools=t.tools,this.toolConfig=t.toolConfig,this.systemInstruction=F(t.systemInstruction),this.requestOptions=s||{}}async initializeDeviceModel(e){if(!this.chromeAdapter||this.chromeAdapter.mode===O.ONLY_IN_CLOUD)return;if(await this.chromeAdapter.downloadIfAvailable(e)===T.UNAVAILABLE){const s=new l(u.API_NOT_ENABLED,"Local LanguageModel API not available in this environment.");if(this.chromeAdapter.mode===O.ONLY_ON_DEVICE)throw s;h.debug(s.message)}await this.chromeAdapter.downloadPromise}async generateContent(e,t){const s=B(e);return ye(this._apiSettings,this.model,{generationConfig:this.generationConfig,safetySettings:this.safetySettings,tools:this.tools,toolConfig:this.toolConfig,systemInstruction:this.systemInstruction,...s},this.chromeAdapter,{...this.requestOptions,...t})}async generateContentStream(e,t){const s=B(e),{stream:o,response:i}=await Oe(this._apiSettings,this.model,{generationConfig:this.generationConfig,safetySettings:this.safetySettings,tools:this.tools,toolConfig:this.toolConfig,systemInstruction:this.systemInstruction,...s},this.chromeAdapter,{...this.requestOptions,...t});return{stream:o,response:i}}startChat(e){return new gt(this._apiSettings,this.model,this.chromeAdapter,{tools:this.tools,toolConfig:this.toolConfig,systemInstruction:this.systemInstruction,generationConfig:this.generationConfig,safetySettings:this.safetySettings,...e},this.requestOptions)}async countTokens(e,t){const s=B(e);return St(this._apiSettings,this.model,s,this.chromeAdapter,{...this.requestOptions,...t})}}function _t(n){var e,t;if(((e=n.thinkingConfig)==null?void 0:e.thinkingBudget)!=null&&((t=n.thinkingConfig)!=null&&t.thinkingLevel))throw new l(u.UNSUPPORTED,"Cannot set both thinkingBudget and thinkingLevel in a config.");if(n.responseSchema!=null&&n.responseJsonSchema!=null)throw new l(u.UNSUPPORTED,"Cannot set both responseSchema and responseJsonSchema in a config.");if((n.responseSchema!=null||n.responseJsonSchema!=null)&&n.responseMimeType!=="application/json"&&n.responseMimeType!=="text/x.enum")throw new l(u.UNSUPPORTED,'responseMimeType must be set to "application/json" or "text/x.enum" if responseSchema or responseJsonSchema are set.')}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Tt{constructor(){if(typeof WebSocket>"u")throw new l(u.UNSUPPORTED,'The WebSocket API is not available in this environment. The "Live" feature is not supported here. It is supported in modern browser windows, Web Workers with WebSocket support, and Node >= 22.')}connect(e){return new Promise((t,s)=>{this.ws=new WebSocket(e),this.ws.binaryType="blob",this.ws.addEventListener("open",()=>t(),{once:!0}),this.ws.addEventListener("error",()=>s(new l(u.FETCH_ERROR,"Error event raised on WebSocket")),{once:!0}),this.ws.addEventListener("close",o=>{o.reason&&h.warn(`WebSocket connection closed by server. Reason: '${o.reason}'`)})})}send(e){if(!this.ws||this.ws.readyState!==WebSocket.OPEN)throw new l(u.REQUEST_ERROR,"WebSocket is not open.");this.ws.send(e)}async*listen(){if(!this.ws)throw new l(u.REQUEST_ERROR,"WebSocket is not connected.");const e=[],t=[];let s=null,o=!1;const i=async c=>{let d;if(c.data instanceof Blob)d=await c.data.text();else if(typeof c.data=="string")d=c.data;else{t.push(new l(u.PARSE_FAILED,`Failed to parse WebSocket response. Expected data to be a Blob or string, but was ${typeof c.data}.`)),s&&(s(),s=null);return}try{const f=JSON.parse(d);e.push(f)}catch(f){const p=f;t.push(new l(u.PARSE_FAILED,`Error parsing WebSocket message to JSON: ${p.message}`))}s&&(s(),s=null)},a=()=>{t.push(new l(u.FETCH_ERROR,"WebSocket connection error.")),s&&(s(),s=null)},r=c=>{var d,f,p;c.reason&&h.warn(`WebSocket connection closed by the server with reason: ${c.reason}`),o=!0,s&&(s(),s=null),(d=this.ws)==null||d.removeEventListener("message",i),(f=this.ws)==null||f.removeEventListener("close",r),(p=this.ws)==null||p.removeEventListener("error",a)};for(this.ws.addEventListener("message",i),this.ws.addEventListener("close",r),this.ws.addEventListener("error",a);!o;){if(t.length>0)throw t.shift();e.length>0?yield e.shift():await new Promise(c=>{s=c})}if(t.length>0)throw t.shift()}close(e,t){return new Promise(s=>{if(!this.ws||(this.ws.addEventListener("close",()=>s(),{once:!0}),this.ws.readyState===WebSocket.CLOSED||this.ws.readyState===WebSocket.CONNECTING))return s();this.ws.readyState!==WebSocket.CLOSING&&this.ws.close(e,t)})}}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class yt{constructor(e,t,s,o){this._setupMessage=e,this._apiSettings=t,this._sessionResumption=s,this.isClosed=!1,this.inConversation=!1,this._serverMessages=null,this._webSocketHandler=o||new Tt,this.connectionPromise=this._connectSession(this._sessionResumption)}async _connectSession(e){const t=new Qe(this._apiSettings);await this._webSocketHandler.connect(t.toString());try{this._serverMessages=this._webSocketHandler.listen();const s={...this._setupMessage,setup:{...this._setupMessage.setup}};e&&(s.setup.sessionResumption=e),s.setup.systemInstruction&&(s.setup.systemInstruction=q(s.setup.systemInstruction)),this._webSocketHandler.send(JSON.stringify(s));const o=(await this._serverMessages.next()).value;if(!o||typeof o!="object"||!("setupComplete"in o))throw await this._webSocketHandler.close(1011,"Handshake failure"),new l(u.RESPONSE_ERROR,"Server connection handshake failed. The server did not respond with a setupComplete message.");this.isClosed=!1}catch(s){throw await this._webSocketHandler.close(),s}}async resumeSession(e){if(!this._sessionResumption)throw new l(u.UNSUPPORTED,"Cannot resume session: no sessionResumption config provided");await this.close(),await this._connectSession(e)}async send(e,t=!0){if(this.isClosed)throw new l(u.REQUEST_ERROR,"This LiveSession has been closed and cannot be used.");const s=L(e),o={clientContent:{turns:[k(s)],turnComplete:t}};this._webSocketHandler.send(JSON.stringify(o))}async sendTextRealtime(e){if(this.isClosed)throw new l(u.REQUEST_ERROR,"This LiveSession has been closed and cannot be used.");const t={realtimeInput:{text:e}};this._webSocketHandler.send(JSON.stringify(t))}async sendAudioRealtime(e){if(this.isClosed)throw new l(u.REQUEST_ERROR,"This LiveSession has been closed and cannot be used.");const t={realtimeInput:{audio:e}};this._webSocketHandler.send(JSON.stringify(t))}async sendVideoRealtime(e){if(this.isClosed)throw new l(u.REQUEST_ERROR,"This LiveSession has been closed and cannot be used.");const t={realtimeInput:{video:e}};this._webSocketHandler.send(JSON.stringify(t))}async sendFunctionResponses(e){if(this.isClosed)throw new l(u.REQUEST_ERROR,"This LiveSession has been closed and cannot be used.");const t={toolResponse:{functionResponses:e.map(fe)}};this._webSocketHandler.send(JSON.stringify(t))}async*receive(){var e;if(this.isClosed)throw new l(u.SESSION_CLOSED,"Cannot read from a Live session that is closed. Try starting a new Live session.");if(this._serverMessages)for await(const t of this._serverMessages)if(t&&typeof t=="object")if(b.SERVER_CONTENT in t){const s=t.serverContent;(e=s==null?void 0:s.modelTurn)!=null&&e.parts&&(s.modelTurn.parts=s.modelTurn.parts.map(_)),yield{type:"serverContent",...s}}else if(b.TOOL_CALL in t)yield{type:"toolCall",...t.toolCall};else if(b.TOOL_CALL_CANCELLATION in t)yield{type:"toolCallCancellation",...t.toolCallCancellation};else if("goAway"in t){const s=t.goAway;yield{type:b.GOING_AWAY_NOTICE,timeLeft:At(s.timeLeft)}}else b.SESSION_RESUMPTION_UPDATE in t?yield{type:b.SESSION_RESUMPTION_UPDATE,...t.sessionResumptionUpdate}:h.warn(`Received an unknown message type from the server: ${JSON.stringify(t)}`);else h.warn(`Received an invalid message from the server: ${JSON.stringify(t)}`)}async close(){this.isClosed||(this.isClosed=!0,await this._webSocketHandler.close(1e3,"Client closed session."))}}function At(n){return!n||!n.endsWith("s")?0:Number(n.slice(0,-1))}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class It extends P{constructor(e,t,s){super(e,t.model),this._webSocketHandler=s,this.generationConfig=t.generationConfig||{},this.tools=t.tools,this.toolConfig=t.toolConfig,this.systemInstruction=F(t.systemInstruction)}async connect(e){let t;this._apiSettings.backend instanceof G?t=`projects/${this._apiSettings.project}/locations/${this._apiSettings.backend.location}/${this.model}`:t=`projects/${this._apiSettings.project}/${this.model}`;const{inputAudioTranscription:s,outputAudioTranscription:o,...i}=this.generationConfig,a=i.contextWindowCompression;delete i.contextWindowCompression;const r={setup:{model:t,generationConfig:i,contextWindowCompression:a,tools:this.tools,toolConfig:this.toolConfig,systemInstruction:this.systemInstruction,inputAudioTranscription:s,outputAudioTranscription:o,sessionResumption:e}},c=new yt(r,this._apiSettings,e,this._webSocketHandler);return await c.connectionPromise,c}}/**
 * @license
 * Copyright 2026 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ct extends Ie{constructor(e,t,s){super(e,t,s),this.params=t,this.requestOptions=s,t.history&&(Ce(t.history),this._history=I(t.history))}_formatRequest(e,t){var o;const s={history:[...this._history,...t,e]};return this.params.templateVariables&&(s.inputs=this.params.templateVariables),this.params.tools&&(s.tools=(o=this.params.tools)==null?void 0:o.map(i=>i.functionDeclarations?{templateFunctions:i.functionDeclarations.map(a=>{if(a.parameters){const r={...a};return delete r.parameters,r.inputSchema=a.parameters,r}return a})}:i)),this.params.toolConfig&&(s.toolConfig=this.params.toolConfig),s}_callGenerateContent(e,t){return _e(this._apiSettings,this.params.templateId,e,{...this.requestOptions,...t})}_callGenerateContentStream(e,t){return Te(this._apiSettings,this.params.templateId,e,{...this.requestOptions,...t})}async sendMessage(e,t){return this._sendMessage(e,t)}async sendMessageStream(e,t){return this._sendMessageStream(e,t)}}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class wt{constructor(e,t){this.requestOptions=t||{},this._apiSettings=de(e)}async generateContent(e,t){return _e(this._apiSettings,e.templateId,{inputs:e.templateVariables,...e.toolConfig!==void 0&&{toolConfig:e.toolConfig}},{...this.requestOptions,...t})}async generateContentStream(e,t){return Te(this._apiSettings,e.templateId,{inputs:e.templateVariables,...e.toolConfig!==void 0&&{toolConfig:e.toolConfig}},{...this.requestOptions,...t})}startChat(e){return new Ct(this._apiSettings,e,this.requestOptions)}}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class N{constructor(e){if(!e.type&&!e.anyOf)throw new l(u.INVALID_SCHEMA,"A schema must have either a 'type' or an 'anyOf' array of sub-schemas.");for(const t in e)this[t]=e[t];this.type=e.type,this.format=e.hasOwnProperty("format")?e.format:void 0,this.nullable=e.hasOwnProperty("nullable")?!!e.nullable:!1}toJSON(){const e={type:this.type};for(const t in this)this.hasOwnProperty(t)&&this[t]!==void 0&&(t!=="required"||this.type===w.OBJECT)&&(e[t]=this[t]);return e}static array(e){return new Pt(e,e.items)}static object(e){return new Dt(e,e.properties,e.optionalProperties)}static string(e){return new ae(e)}static enumString(e){return new ae(e,e.enum)}static integer(e){return new Nt(e)}static number(e){return new bt(e)}static boolean(e){return new Lt(e)}static anyOf(e){return new Mt(e)}}class Nt extends N{constructor(e){super({type:w.INTEGER,...e})}}class bt extends N{constructor(e){super({type:w.NUMBER,...e})}}class Lt extends N{constructor(e){super({type:w.BOOLEAN,...e})}}class ae extends N{constructor(e,t){super({type:w.STRING,...e}),this.enum=t}toJSON(){const e=super.toJSON();return this.enum&&(e.enum=this.enum),e}}class Pt extends N{constructor(e,t){super({type:w.ARRAY,...e}),this.items=t}toJSON(){const e=super.toJSON();return e.items=this.items.toJSON(),e}}class Dt extends N{constructor(e,t,s=[]){super({type:w.OBJECT,...e}),this.properties=t,this.optionalProperties=s}toJSON(){const e=super.toJSON();e.properties={...this.properties};const t=[];if(this.optionalProperties){for(const s of this.optionalProperties)if(!this.properties.hasOwnProperty(s))throw new l(u.INVALID_SCHEMA,`Property "${s}" specified in "optionalProperties" does not exist.`)}for(const s in this.properties)this.properties.hasOwnProperty(s)&&(e.properties[s]=this.properties[s].toJSON(),this.optionalProperties.includes(s)||t.push(s));return t.length>0&&(e.required=t),delete e.optionalProperties,e}}class Mt extends N{constructor(e){if(e.anyOf.length===0)throw new l(u.INVALID_SCHEMA,"The 'anyOf' array must not be empty.");super({...e,type:void 0}),this.anyOf=e.anyOf}toJSON(){const e=super.toJSON();return this.anyOf&&Array.isArray(this.anyOf)&&(e.anyOf=this.anyOf.map(t=>t.toJSON())),e}}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const vt=16e3,kt=24e3,we="audio-processor",Ut=`
  class AudioProcessor extends AudioWorkletProcessor {
    constructor(options) {
      super();
      this.targetSampleRate = options.processorOptions.targetSampleRate;
      // 'sampleRate' is a global variable available inside the AudioWorkletGlobalScope,
      // representing the native sample rate of the AudioContext.
      this.inputSampleRate = sampleRate;
    }

    /**
     * This method is called by the browser's audio engine for each block of audio data.
     * Input is a single input, with a single channel (input[0][0]).
     */
    process(inputs) {
      const input = inputs[0];
      if (input && input.length > 0 && input[0].length > 0) {
        const pcmData = input[0]; // Float32Array of raw audio samples.
        
        // Simple linear interpolation for resampling.
        const resampled = new Float32Array(Math.round(pcmData.length * this.targetSampleRate / this.inputSampleRate));
        const ratio = pcmData.length / resampled.length;
        for (let i = 0; i < resampled.length; i++) {
          resampled[i] = pcmData[Math.floor(i * ratio)];
        }

        // Convert Float32 (-1, 1) samples to Int16 (-32768, 32767)
        const resampledInt16 = new Int16Array(resampled.length);
        for (let i = 0; i < resampled.length; i++) {
          const sample = Math.max(-1, Math.min(1, resampled[i]));
          if (sample < 0) {
            resampledInt16[i] = sample * 32768;
          } else {
            resampledInt16[i] = sample * 32767;
          }
        }
        
        this.port.postMessage(resampledInt16);
      }
      // Return true to keep the processor alive and processing the next audio block.
      return true;
    }
  }

  // Register the processor with a name that can be used to instantiate it from the main thread.
  registerProcessor('${we}', AudioProcessor);
`;class xt{constructor(e,t,s){this.liveSession=e,this.options=t,this.deps=s,this.isStopped=!1,this.stopDeferred=new ve,this.playbackQueue=[],this.scheduledSources=[],this.nextStartTime=0,this.isPlaybackLoopRunning=!1,this.liveSession.inConversation=!0,this.receiveLoopPromise=this.runReceiveLoop().finally(()=>this.cleanup()),this.deps.workletNode.port.onmessage=o=>{if(this.isStopped)return;const i=o.data,r={mimeType:"audio/pcm",data:btoa(String.fromCharCode.apply(null,Array.from(new Uint8Array(i.buffer))))};this.liveSession.sendAudioRealtime(r)}}async stop(){this.isStopped||(this.isStopped=!0,this.stopDeferred.resolve(),await this.receiveLoopPromise)}cleanup(){this.interruptPlayback(),this.deps.workletNode.port.onmessage=null,this.deps.workletNode.disconnect(),this.deps.sourceNode.disconnect(),this.deps.mediaStream.getTracks().forEach(e=>e.stop()),this.deps.audioContext.state!=="closed"&&this.deps.audioContext.close(),this.liveSession.inConversation=!1}enqueueAndPlay(e){this.playbackQueue.push(e),this.processPlaybackQueue()}interruptPlayback(){[...this.scheduledSources].forEach(e=>e.stop(0)),this.playbackQueue.length=0,this.nextStartTime=this.deps.audioContext.currentTime}async processPlaybackQueue(){if(!this.isPlaybackLoopRunning){for(this.isPlaybackLoopRunning=!0;this.playbackQueue.length>0&&!this.isStopped;){const e=this.playbackQueue.shift();try{const t=new Int16Array(e),s=t.length,o=this.deps.audioContext.createBuffer(1,s,kt),i=o.getChannelData(0);for(let r=0;r<s;r++)i[r]=t[r]/32768;const a=this.deps.audioContext.createBufferSource();a.buffer=o,a.connect(this.deps.audioContext.destination),this.scheduledSources.push(a),a.onended=()=>{this.scheduledSources=this.scheduledSources.filter(r=>r!==a)},this.nextStartTime=Math.max(this.deps.audioContext.currentTime,this.nextStartTime),a.start(this.nextStartTime),this.nextStartTime+=o.duration}catch(t){h.error("Error playing audio:",t)}}this.isPlaybackLoopRunning=!1}}async runReceiveLoop(){var t;const e=this.liveSession.receive();for(;!this.isStopped;){const s=await Promise.race([e.next(),this.stopDeferred.promise]);if(this.isStopped||!s||s.done)break;const o=s.value;if(o.type==="serverContent"){const i=o;i.interrupted&&this.interruptPlayback();const a=(t=i.modelTurn)==null?void 0:t.parts.find(r=>{var c,d;return(r==null?void 0:r.type)==="inlineData"&&((d=(c=r.inlineData)==null?void 0:c.mimeType)==null?void 0:d.startsWith("audio/"))});if(a&&a.type==="inlineData"){const r=Uint8Array.from(atob(a.inlineData.data),c=>c.charCodeAt(0)).buffer;this.enqueueAndPlay(r)}}else if(o.type==="toolCall")if(!this.options.functionCallingHandler)h.warn("Received tool call message, but StartAudioConversationOptions.functionCallingHandler is undefined. Ignoring tool call.");else try{const i=await this.options.functionCallingHandler(o.functionCalls);this.isStopped||this.liveSession.sendFunctionResponses([i])}catch(i){throw new l(u.ERROR,`Function calling handler failed: ${i.message}`)}}}}async function tn(n,e={}){if(n.isClosed)throw new l(u.SESSION_CLOSED,"Cannot start audio conversation on a closed LiveSession.");if(n.inConversation)throw new l(u.REQUEST_ERROR,"An audio conversation is already in progress for this session.");if(typeof AudioWorkletNode>"u"||typeof AudioContext>"u"||typeof navigator>"u"||!navigator.mediaDevices)throw new l(u.UNSUPPORTED,"Audio conversation is not supported in this environment. It requires the Web Audio API and AudioWorklet support.");let t;try{t=new AudioContext,t.state==="suspended"&&await t.resume();const s=await navigator.mediaDevices.getUserMedia({audio:!0}),o=new Blob([Ut],{type:"application/javascript"}),i=URL.createObjectURL(o);await t.audioWorklet.addModule(i);const a=t.createMediaStreamSource(s),r=new AudioWorkletNode(t,we,{processorOptions:{targetSampleRate:vt}});a.connect(r);const c=new xt(n,e,{audioContext:t,mediaStream:s,sourceNode:a,workletNode:r});return{stop:()=>c.stop()}}catch(s){throw t&&t.state!=="closed"&&t.close(),s instanceof l||s instanceof DOMException?s:new l(u.ERROR,`Failed to initialize audio recording: ${s.message}`)}}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function nn(n=De(),e){n=Le(n);const t=Pe(n,D),s=(e==null?void 0:e.backend)??new W,o=Be(s),i=t.getImmediate({identifier:o}),a=i.options;if(a){const r=e==null?void 0:e.useLimitedUseAppCheckTokens,c=!!a.useLimitedUseAppCheckTokens;if(r!=null&&!!r!==c)throw new l(u.ALREADY_INITIALIZED,`getAI() has already been called for app "${n.name}" and this backend with useLimitedUseAppCheckTokens: ${c}. This option cannot be changed after the AI instance has been initialized. Pass the desired options to the first getAI() call for this app and backend, or omit useLimitedUseAppCheckTokens to reuse the existing instance.`);return i}return i.options={useLimitedUseAppCheckTokens:(e==null?void 0:e.useLimitedUseAppCheckTokens)??!1},i}const Gt=["mode","onDeviceParams","inCloudParams"];function sn(n,e,t){var r;const s=e;let o;if(s.mode){for(const c of Object.keys(e))Gt.includes(c)||h.warn(`When a hybrid inference mode is specified (mode is currently set to ${s.mode}), "${c}" cannot be configured at the top level. Configuration for in-cloud and on-device must be done separately in inCloudParams and onDeviceParams. Configuration values set outside of inCloudParams and onDeviceParams will be ignored.`);o=s.inCloudParams||{model:Ve}}else o=e;if(!o.model)throw new l(u.NO_MODEL,"Must provide a model name. Example: getGenerativeModel({ model: 'my-model-name' })");const i=(r=n.chromeAdapterFactory)==null?void 0:r.call(n,s.mode,typeof window>"u"?void 0:window,s.onDeviceParams),a=new Ot(n,o,t,i);return a._apiSettings.inferenceMode=s.mode,a}function on(n,e){if(!e.model)throw new l(u.NO_MODEL,"Must provide a model name for getLiveGenerativeModel. Example: getLiveGenerativeModel(ai, { model: 'my-model-name' })");return new It(n,e)}function an(n,e){return new wt(n,e)}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ft(){ke(new Ue(D,qe,"PUBLIC").setMultipleInstances(!0)),X(z,Y),X(z,Y,"esm2020")}Ft();export{l as AIError,u as AIErrorCode,P as AIModel,G as AgentPlatformBackend,Mt as AnyOfSchema,Pt as ArraySchema,le as Backend,y as BackendType,Wt as BlockReason,Lt as BooleanSchema,g as FinishReason,Jt as FunctionCallingMode,Ot as GenerativeModel,W as GoogleAIBackend,Bt as HarmBlockMethod,Vt as HarmBlockThreshold,$t as HarmCategory,Yt as HarmProbability,ce as HarmSeverity,jt as ImageConfigAspectRatio,qt as ImageConfigImageSize,O as InferenceMode,A as InferenceSource,Nt as IntegerSchema,zt as Language,It as LiveGenerativeModel,b as LiveResponseType,yt as LiveSession,Kt as Modality,bt as NumberSchema,Dt as ObjectSchema,Xt as Outcome,ee as POSSIBLE_ROLES,Qt as ResponseModality,N as Schema,w as SchemaType,ae as StringSchema,wt as TemplateGenerativeModel,Zt as ThinkingLevel,en as URLRetrievalStatus,nn as getAI,sn as getGenerativeModel,on as getLiveGenerativeModel,an as getTemplateGenerativeModel,tn as startAudioConversation};
