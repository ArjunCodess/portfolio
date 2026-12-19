# GitHub README: arjuncodess/crest

> Repository: https://github.com/arjuncodess/crest
> Retrieved: 2026-12-19T10:46:36.292Z
> Technical reference snapshot. Current personal facts, achievements, and project status are maintained separately.

# CREST

**Constrained Reconstruction and Estimation of Spatiotemporal Traffic**

CREST reconstructs missing freeway measurements, predicts short-horizon queues, and estimates nonnegative path flows from sparse link counts. It combines graph and temporal features, wave-aware residual models, physical feasibility constraints, and explicitly attributed external checkpoints. Numerical replay makes the final predictions inspectable; generalization to real traffic remains untested.

**Abstract accepted for a speaker presentation at [ISFO 2027](https://itsaustralia-its-australia-5th-isfo.eventsairsite.com/)**, the 5th International Symposium on Freeway and Tollway Operations, in Melbourne (25–28 May 2027). The accepted abstract is "Testing Freeway Detector Outages, Reporting Delays with Archived Traffic Data."

The research implementation by **Arjun Vijay Prakash** covers four connected tasks on the synthetic TrafficFlowBench participant release:

- Recover missing speed and flow across ten directional corridors.
- Predict queue membership at six five-minute horizons.
- Check fundamental-diagram feasibility while distinguishing it from vehicle conservation.
- Estimate path demand against observed link counts and a weak prior.

The manuscript is [paper/main.tex](paper/main.tex), with its compiled PDF at [paper/main.pdf](paper/main.pdf).

## Submission context

CREST was developed for **IEEE Big Data Cup 2026, Challenge 06, Track 2: TrafficFlowBench**, associated with the IEEE International Conference on Big Data 2026. Predictions were submitted through the [Kaggle competition](https://www.kaggle.com/competitions/2026-ieee-big-data-traffic-flow-bench), with final selected entries `58067798` and `58063635`. The accompanying code package and IEEE two-column manuscript were emailed to the organizers on November 7, 2026. This records the competition submission and technical handoff; it does not imply paper acceptance, publication, or an award.

## Key achievements

- Purged temporal validation separates fitting and validation feature construction; a separate family-held-out experiment tests shared tree features.
- Directed wave context augments cross-sensor residual trees, with paired development-block comparisons and explicit promotion gates.
- A link-space dual solver estimates nonnegative path flows without a dense path-by-path Hessian; small-case tests compare it against primal nonnegative least squares.
- The final checkpoint replay matched all 6,980,503 submission rows within numerical tolerance, generating predictions before reading the reference CSV.
- External sources, licenses, and blending weights remain explicit, so ensemble performance cannot be mistaken for the original pipeline's result.

## Overview

### What it does

CREST reads road topology, masked observations, queue histories, and path-incidence matrices. Reconstruction uses graph and temporal context; queue heads use causal histories; path estimation fits released counts. The merger rejects missing, nonfinite, duplicated, or invalid predictions instead of silently filling them.

### Why it matters

Sparse traffic measurements couple prediction and physical feasibility, but available observations do not identify every evaluation target. CREST separates measured results, proxy experiments, and unavailable official quantities so the limits of the system remain visible.

### What is contributed here

The original system integrates graph-temporal boosting, cross-sensor residual features, directed wave context, conditional queue localization, a fixed-speed feasibility map, and regularized nonnegative path estimation. The contribution is an evaluated applied system and its experimental controls. Its individual learning and optimization techniques are established methods; this repository does not establish a new general-purpose algorithm.

The final ensemble additionally uses anubisyy's public CatBoost reconstruction and causal queue checkpoints and BizAI's U-Net2 checkpoints. Those models belong to their authors. See [THIRD_PARTY.md](THIRD_PARTY.md).

### How it works

1. Read official schemas and construct directed upstream/downstream features with twelve five-minute history steps.
2. Fit reconstruction models on the training prefix, using a purged temporal boundary and artificial masking for development comparisons.
3. Estimate queue locations from causal histories, conditioning on the published onset-window contract where applicable.
4. Constrain speed and flow against the triangular fundamental diagram. Derived density makes `q = k * v` an identity; it does not prove conservation.
5. Solve regularized nonnegative path flows against finite observed counts and the released prior.
6. Replay selected checkpoints, blend attributed state predictions, and validate the complete ordered upload contract.

### What we found

The original system reached a public composite of **0.83220**. Public queue replacement and state blending yielded **0.86438**; adding BizAI U-Net2 state predictions yielded **0.87387**. These are historical public leaderboard receipts, not scores generated by running this checkout. Private scores and official task-level breakdowns remain unavailable.

The primary state blend is 25% original reconstruction, 25% anubisyy CatBoost, and 50% BizAI U-Net2. The fallback uses equal original/CatBoost weights. Both retain the original path solver and use public queue checkpoints. The original wave update's isolated public gain was 0.00013 composite, substantially smaller than the ensemble gains.

The [preserved replay receipt](results/checkpoint_replay.json) covers 6,735,795 state rows, 174,000 queue rows, and 70,708 path-flow rows. Queue and path values matched exactly; the maximum state difference was 5.46e-12. Different CSV serialization produced different byte hashes, so this is numerical reproducibility rather than a byte-identical file.

## Running

Run commands from this directory. Create an environment and install the recorded replay dependencies:

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements-v8.lock.txt
python -m pytest
```

On Linux or macOS, activate with `source .venv/bin/activate`. The recorded environment used Python 3.14 and an RTX 4060 with 8 GB VRAM. A compatible CUDA PyTorch build is required for GPU execution. [The reproduction guide](docs/reproducibility.md) separates setup, original training, and final checkpoint replay.

Check restored replay inputs before starting inference:

```powershell
python scripts/validate_v8_prereqs.py --release-root PATH_TO_PUBLIC_RELEASE --package-root PATH_TO_RESTORED_PACKAGE
```

Generate the final hybrid from a restored checkpoint package and the official participant release:

```powershell
python scripts/reproduce_v8_submission.py --release-root PATH_TO_PUBLIC_RELEASE --package-root PATH_TO_RESTORED_PACKAGE --output artifacts/replayed --device GPU
```

Use `--variant cat` for the fallback. Optional `--reference PATH_TO_REFERENCE.csv` compares values after prediction. A source checkout does not contain fitted weights or raw observations; those inputs must be restored. Synthetic fixtures test software behavior and cannot reproduce benchmark scores.

## Data

Acquire the participant release through the [official competition](https://www.kaggle.com/competitions/2026-ieee-big-data-traffic-flow-bench), subject to its access rules. Its root contains `corridors/`, `submission_key.csv`, and the released templates and metadata. Keep observations under ignored storage or pass an external path.

Final replay also requires the original checkpoint directories and attributed external assets. [THIRD_PARTY.md](THIRD_PARTY.md) records their sources and licenses. Training from scratch is a separate operation and is not claimed to recreate the historical ensemble scores automatically.

## Interpretation caveats

- Queue labels are withheld, so observed-speed proxies cannot establish official queue accuracy.
- Official conservation depends on unreleased boundary flows. Fundamental-diagram feasibility cannot certify near-zero conservation error.
- Link counts underdetermine path demand; a close count fit does not identify hidden path truth.
- Later development blocks participated in retention decisions, so their improvements are not independent test estimates.
- Neural reconstruction used a short compute-limited fit and underperformed trees; this does not establish general superiority of tree models.
- Synthetic corridors and public leaderboard gains do not establish robustness on measured traffic or an unseen benchmark.

## Outputs

Replay writes `submission.csv` and `reproduction_audit.json` under the selected output directory, alongside component outputs. Experiments also export metric tables, model manifests, and validation arrays. Predictions, caches, raw data, and fitted weights stay out of Git.

Build the manuscript with a local TeX installation containing IEEEtran and BibTeX:

```powershell
cd paper
latexmk -pdf -interaction=nonstopmode -halt-on-error main.tex
```

Committed figure and table inputs support manuscript compilation. Regenerating their numerical content requires matching experiment artifacts, as described in the reproduction guide.

## Research: identifiability-aware inference (V1 pilot)

A separate synthetic stack under [`src/research/`](src/research/) studies **partial identification of OD/path flows under count intervals** and **discrete boundary-aware conservation** with masked storage observations. It does not replace the competition pipeline and does not reproduce historical leaderboard composites (0.83220 / 0.87387).

- Formulation and limits: [docs/research_formulation.md](docs/research_formulation.md)
- Development vs final protocol: [docs/research_protocol.md](docs/research_protocol.md)
- Outcomes and commands: [docs/research_results.md](docs/research_results.md)
- Configs: [configs/research/](configs/research/)

```powershell
python -m pytest tests/test_research_conservation.py tests/test_research_partial_id.py tests/test_research_protocol.py tests/test_research_runner.py tests/test_research_simulator.py
python -m src.research.runner --mode development --output results/research --force
```

Default runner mode is **development** (bundled `dev_pilot.json` when `--config` is omitted). Development overwrites require `--force`. Final holdout **v3** is **archived** (`retired_failed`, not rerun). **v4** is the amended active reserve (`configs/research/final_protocol_v4.json`); a single completed run is recorded under `results/research_final_v4/` with receipt and registry guard (repeat blocked without override). See [docs/research_results.md](docs/research_results.md).

### 2027 research status

The offline work is complete. The repository contains the experiment code, scored results from synthetic fixtures and archived PeMS and NGSIM data, and the analysis and interpretation used to revise the papers. All eight PDFs were rebuilt and checked. [Results](results/crest-roadmap/) · [Evaluation](docs/crest-evaluation.md) · [Venue drafts](paper/) · [Preprint](research_manuscript/main.pdf)

The frozen real-data evaluation is still open. The candidate PeMS schedule has zero of ten eligible holdout days, and the tested trajectory fallback requires an independent archive. The live pilot is outside the current scope. [Readiness report](results/crest-roadmap/itsc-readiness.json) · [Reproduction commands](docs/crest-implementation.md)

## Repository layout

- [src/](src/): ingestion, graph features, reconstruction, queues, physics, path estimation, and upload contracts.
- [src/research/](src/research/): identifiability pilot (synthetic simulator, LP bounds, conservation estimator, CLI).
- [scripts/](scripts/): reusable training, replay, comparison, and verification commands.
- [tests/](tests/): contract, solver, causal-history, and reproduction checks.
- [paper/](paper/): one current manuscript, bibliography, and figure/table inputs.
- [results/checkpoint_replay.json](results/checkpoint_replay.json): preserved numerical replay and archive-integrity evidence.
- [docs/reproducibility.md](docs/reproducibility.md): required inputs and execution paths.
- [starter/](starter/): attributed organizer utilities with their original license.

## LLM usage and author responsibility

LLMs assisted code implementation, debugging, repository documentation, and manuscript drafting. Arjun Vijay Prakash states that he personally reviewed and verified the final work, confirms the research as his own subject to the external contributions credited above, and accepts responsibility for its methods, results, and claims. This author confirmation does not replace the experimental evidence or resolve the stated limitations.

## Acknowledgments

The project uses TrafficFlowBench's participant release and MIT-licensed organizer utilities. The final ensemble credits anubisyy's CC0 public assets and Izbassar Orynbassar and Sevgi Erdogan's MIT-licensed BizAI release. Their work is attributed in [THIRD_PARTY.md](THIRD_PARTY.md) and the manuscript.

