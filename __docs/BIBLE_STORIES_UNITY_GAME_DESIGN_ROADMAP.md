# Bible Stories - Unity Reader & Download App
## Game design and development roadmap

**Proposal - 16 December 2026**

**Status** Existing interactive web stories and downloadable packages. Unity app proposed, with no Unity project or device build verified in the inspected repositories.

## 1. Vision

Bring the Bible Stories interactive comic collection into a dedicated Unity-powered app. Readers browse a visual library, download individual stories, then read and play their chapter challenges offline. The app should make it easy to see what is installed, resume a story and manage storage.

The experience combines illustrated narrative, choices and short chapter games. Completing a challenge advances an act. Existing bonus-story unlocks should remain available where supported by the story. The first release prioritises preserving the existing stories and touch interactions.

## 2. Audience and experience

- **Readers** browse illustrated covers, choose a story and read at their own pace.
- **Teachers and families** can prepare stories while connected and use them later without a connection.
- **Returning readers** see installed stories and resume their saved position where the story runtime exposes it.

| Screen | Intended behaviour |
| --- | --- |
| Library | Search or browse the published catalogue, see cover, title, download size and availability. |
| Story details | Show synopsis, version and download or read action. |
| Downloads | Show byte progress, cancel, retry and clear error messages. |
| My stories | Open, update or remove installed stories and see storage use. |
| Reader | Display the story, support touch, audio and chapter challenges, and return safely to the library. |
| Settings | Offer sound and accessibility preferences, storage management and clear offline status. |

## 3. Development baseline

| Area | Verified starting point | Remaining work |
| --- | --- | --- |
| Story content | Interactive HTML/CSS/JavaScript stories, per-story folders, shared chapter games, audio and mobile controls. | Verify each story in the chosen Unity reader host and fix compatibility issues. |
| Catalogue | `assets/journey/stories.json` contains 25 entries in the local checkout. | Map catalogue IDs to downloadable packages, cover art and version information. |
| Packages | `dist/manifest.json` lists 25 packages with entry paths, sizes and SHA-256 hashes. `PACKAGING.md` documents ZIP layout and the GitHub Actions workflow. | Verify the deployed catalogue and hashes agree, and establish a trusted release process. |
| MediaMesh reference | The separate Flutter project contains a story library, per-file downloader, ZIP installer, local HTTP server and WebView reader. | Port the relevant behaviour to C#/Unity and platform integrations. No Flutter code is assumed to run inside Unity. |
| Unity app | No Unity implementation was identified in the inspected Bible Stories or MediaMesh source layout. | Create the Unity project, UI, downloader, installation service, reader host and platform builds. |

The local package validation command passed for 25 stories on 16 December 2026. This checks local package resolution. It does not establish that the published server or a Unity device build works.

## 4. Proposed technical design

Use Unity for the app shell, library UI, downloads and local installation. For the first release, investigate a native WebView integration to run the existing HTML, CSS and JavaScript stories. Unity does not itself execute the existing browser runtime as a story player. The integration and its platform licensing must be validated during the first two weeks.

| Component | Proposed responsibility |
| --- | --- |
| Catalogue service | Fetch and validate catalogue and package manifest over HTTPS. Cache the last valid catalogue and bundle a small fallback for offline browsing. |
| Download service | Use UnityWebRequest with a file download handler to save ZIPs to temporary storage. Track bytes and expose cancel, retry and clear errors. |
| Package installer | Check expected size and SHA-256, reject unsafe archive paths and excessive expansion, then extract to a staging directory. Validate the entry page before activating the new version. |
| Installed library | Store version, entry path and installation metadata in application-managed persistent storage. Retain the previous working version until an update succeeds. |
| Reader host | Open installed content through a platform-appropriate local origin, preserving relative paths, JavaScript, fetch, audio and touch. Test loopback serving or a supported local URL scheme per platform. |
| Progress | Define a narrow reader-to-app bridge for act completion and resume state. Keep story progress outside package files so updates and reinstalls do not silently erase it. |
| Publishing | Reuse the existing ZIP workflow. Publish compatible catalogue and package metadata together, with rollback to a known-good release. |

A matching SHA-256 checks the downloaded bytes against the manifest. Authenticity also depends on trusting the manifest. Evaluate signed release metadata and key rotation before public distribution. Restrict the reader to installed content and approved origins, and validate bridge messages.

### Reader decision

The recommended first milestone is a proof of concept with a real packaged story on Android and iOS. If native WebView integration cannot meet offline, audio, input or distribution requirements, estimate a Unity-native story renderer as a separate scope. That renderer would require conversion of story data and chapter games and is not included in the baseline schedule. Desktop support is a later decision.

### Installation flow

1. Select a story and read its package metadata.
2. Download to temporary storage with visible progress.
3. Verify integrity and extract safely into staging.
4. Check the entry point and write installation metadata.
5. Activate the complete installation, keeping any previous version until success.
6. Open locally and persist progress separately.

## 5. Roadmap

**Planning estimate** 16 weeks from kickoff for a mobile beta and release candidate, assuming one Unity developer with part-time web/content and QA support, access to test devices and an approved WebView solution. Dates below illustrate a 5 January 2027 kickoff. Store review and major native renderer work are outside this estimate.

| Phase | Timing | Deliverable and acceptance gate | Status |
| --- | --- | --- | --- |
| 0 - Existing foundation | Complete by Dec 2026 | Web stories, package workflow and MediaMesh reference code available. Local package check passes. | Existing |
| 1 - Feasibility | Weeks 1-2 - 5-18 Jan | Create Unity project. Open one packaged story offline on Android and iOS. Verify JavaScript, fetch, touch, audio and chapter games. Decide reader integration and licensing. | Planned |
| 2 - Library and download | Weeks 3-5 - 19 Jan-8 Feb | Build catalogue and library UI. Download one ZIP to disk with progress, cancellation and retry. Show offline catalogue fallback. | Planned |
| 3 - Installation | Weeks 6-8 - 9 Feb-1 Mar | Verify hashes, safely extract and activate packages. Support delete and update. Demonstrate that interrupted or corrupt downloads leave an existing installation usable. | Planned |
| 4 - Reader integration | Weeks 9-11 - 2-22 Mar | Integrate local reading, chapter completion and resume. Test representative large, nested and game-heavy stories on devices. | Planned |
| 5 - Beta and content QA | Weeks 12-14 - 23 Mar-12 Apr | Validate all published packages, test airplane mode and storage pressure, check accessibility and performance, fix blockers. | Planned |
| 6 - Release candidate | Weeks 15-16 - 13-26 Apr | Produce signed candidate builds, complete release checklist, documentation and staged rollout plan. | Planned |

Timing is conditional on the feasibility gate. App-store review, signing access, device availability and platform-specific reader issues can move release dates.

## 6. Scope and priorities

**First release** includes Android and iOS library browsing, HTTPS ZIP downloads, safe installation, offline reading, progress where supported, update and removal, accessibility checks and error recovery.

**Later** consider desktop builds, translated catalogue metadata, shared asset deduplication, optional background downloads and richer Unity-native scenes. Background transfers require platform-specific design and testing. MediaMesh-style peer-to-peer distribution, cloud storage and blockchain anchoring are outside the initial release.

## 7. Validation and risks

| Risk | Mitigation and acceptance evidence |
| --- | --- |
| WebView compatibility | Test a real story on both platforms before committing to the integration. Exercise dynamic fetch, games, audio, touch and navigation. |
| Large packages and limited storage | Stream to disk, check available space before extraction, measure peak disk and memory use on low-end devices. |
| Interrupted updates | Stage updates separately. Test network loss, process termination, corrupt ZIPs and recovery without losing the previous version. |
| Missing assets | Run package validation and test representative shared paths and nested stories such as Babel. Verify the full catalogue before release. |
| Untrusted content | Validate paths, cap extraction size, verify hashes and restrict reader navigation. Review release signing and manifest trust. |
| Progress integration | Prototype a versioned bridge and test completion, restart and package replacement. Document stories that lack integration hooks. |

Release acceptance requires a fresh install to download and open a story, then reopen it in airplane mode after restarting the app. Test completion and resume, update and removal, cancelled downloads, malformed manifests, hash failures and low storage on physical devices. Verify touch targets, text scaling, sound controls and screen-reader access to the native library UI.

## 8. Resources and decisions

Allocate a Unity developer, part-time web/content support and device QA time. Budget for any required WebView integration licence, test devices, developer accounts and signing. Confirm platform scope and content rights before release. At the end of week 2, approve the reader approach and revise the estimate if the proof of concept exposes a blocker.

## 9. Evidence and references

- [Bible Stories packaging](../PACKAGING.md) and [package manifest](../dist/manifest.json)
- [Story catalogue](../assets/journey/stories.json) and [architecture](../ARCHITECTURE.md)
- MediaMesh reference at `/Users/nigelmorris/AndroidStudioProjects/MediaMesh`, especially `lib/core/story_library.dart`, `story_package_installer_io.dart`, `story_local_server.dart` and `lib/ui/screens/story_reader_screen.dart`
- [Unity DownloadHandlerFile](https://docs.unity.com/en-us/engine/6000.0/script-reference/unityengine/networking/downloadhandlerfile)
- [Unity streaming assets and writable storage guidance](https://docs.unity.com/en-us/engine/6000.0/manual/building-and-publishing/streaming-assets)
