# Changelog

All notable changes to this project will be documented in this file.

## [2.13.0] - 2026-11-23

Catalog synced with the live Bedrock offering (us-west-2 `ListFoundationModels`).

### ✨ Added

- **Claude 5.x family** (each with a `-Thinking` variant): Claude-Fable-5-2, Claude-Fable-5-1, Claude-Fable-5, Claude-Opus-5-5, Claude-Opus-5, Claude-Opus-4-8, Claude-Sonnet-5-5, Claude-Sonnet-5, Claude-Haiku-5-5. Thinking variants use `thinking.type: "adaptive"`.
- **OpenAI GPT-5.x / 6.x**: GPT-5.4, GPT-5.5, GPT-5.6-Luna/Sol/Terra, GPT-6-Astra/Luna/Sol, GPT-6.1-Sol/Terra, GPT-6.2-Astra/Sol (vision, Converse API only)
- **xAI**: Grok-4.6, Grok-4.7 (vision, Converse API only)
- **Moonshot**: Kimi-K3, Kimi-K3.1 (vision, Converse API only)
- **Z.AI**: GLM-5.3
- **Mistral**: Devstral-2-123B
- **OpenAI**: GPT-OSS-Safeguard-120B, GPT-OSS-Safeguard-20B
- `temperature_unsupported` model flag: the Converse path omits `temperature` for models that reject it
- Adaptive thinking support (`thinking.type: "adaptive"`) in both Invoke and Converse paths

### 🗑️ Removed (no longer offered by Bedrock)

- Claude-4-Sonnet, Claude-4-Sonnet-Thinking
- Qwen3-Coder-Next
- Claude-4-1-Opus, Claude-4-1-Opus-Thinking, Claude-4-5-Sonnet, Claude-4-5-Sonnet-Thinking, DeepSeek-R1, Llama-3-3-70b, Llama-4-Scout-17b, Llama-4-Maverick-17b (marked LEGACY by Bedrock)
- Palmyra-X4, Palmyra-X5 (LEGACY; dropped by request, no longer invocable on-demand)

### 🔄 Changed

- Updated dependencies: `sharp` 0.34 → 0.35 (includes a high-severity security fix), `dotenv` 17 → 18 and `@aws-sdk/client-bedrock-runtime` 3.1048 → 3.1175

### 🐛 Fixed

- Claude-Opus-4-7 / -Thinking: modelId was `us.anthropic.claude-opus-4-7-v1` (invalid); now `us.anthropic.claude-opus-4-7`. These models also require `temperature_unsupported` and adaptive thinking, now set.
- `temperature_unsupported` is also honored on the Invoke API path

### ⚠️ Notes

- Final sweep (Converse + Invoke where supported, streaming): all entries not listed below pass. 9 are blocked only by AWS Marketplace access on the test account (their `us.` profile IDs exist): Claude-Fable-5-1, Claude-Fable-5-2, Claude-Opus-5-5, Claude-Sonnet-5 (each + Thinking) and GPT-6.2-Astra. Token limits for the Claude 5.x entries are inferred from comparable Claude entries.

## [2.12.0] - 2026-05-16

### 🗑️ Removed (EOL Models)

| Model | Model ID | EOL Date |
|---|---|---|
| Llama-3-8b | meta.llama3-8b-instruct-v1:0 | Apr 23, 2025 |
| Llama-3-70b | meta.llama3-70b-instruct-v1:0 | Apr 23, 2025 |
| Llama-3-1-8b | us.meta.llama3-1-8b-instruct-v1:0 | Jul 23, 2025 |
| Llama-3-1-70b | us.meta.llama3-1-70b-instruct-v1:0 | Jul 23, 2025 |
| Mistral-7b | mistral.mistral-7b-instruct-v0:2 | Mar 1, 2025 |
| Mixtral-8x7b | mistral.mixtral-8x7b-instruct-v0:1 | Mar 1, 2025 |
| Mistral-Large (2402) | mistral.mistral-large-2402-v1:0 | Apr 3, 2025 |

### ✨ Added

- **Claude-Opus-4-7** — Anthropic's Claude Opus 4.7 model with vision support, 128k output, cross-region inference
- **Claude-Opus-4-7-Thinking** — Claude Opus 4.7 with thinking/reasoning mode enabled
- **Nemotron-Super-3-120B** — NVIDIA Nemotron 3 Super 120B; text only, 32k output, OpenAI-compatible messages API
- **Nemotron-Nano-12B-v2** — NVIDIA Nemotron Nano 12B v2; vision-language model, 8k output
- **Nemotron-Nano-9B-v2** — NVIDIA Nemotron Nano 9B v2; text only, 8k output
- **Nemotron-Nano-3-30B** — NVIDIA Nemotron Nano 3 30B; text only, 8k output
- **GLM-4.7** — Z.AI GLM 4.7; multilingual reasoning/coding, 4k output
- **GLM-4.7-Flash** — Z.AI GLM 4.7 Flash; faster/cheaper GLM 4.7 variant, 4k output
- **GLM-5** — Z.AI GLM 5; latest generation, 128k output
- **Palmyra-X4** — Writer Palmyra X4; enterprise writing/reasoning, 8k output
- **Palmyra-X5** — Writer Palmyra X5; latest Writer flagship, 8k output
- **Palmyra-Vision-7B** — Writer Palmyra Vision 7B; vision-enabled, 4k output

---

## [2.11.0] - 2026-04-15

### 🗑️ Removed (EOL Models)

| Model | EOL Date |
|---|---|
| Claude-3-7-Sonnet | Apr 28, 2026 |
| Claude-3-7-Sonnet-Thinking | Apr 28, 2026 |
| Claude-4-Opus | May 31, 2026 |
| Claude-4-Opus-Thinking | May 31, 2026 |
| Claude-3-5-Haiku | Jun 19, 2026 |
| Claude-3-5-Sonnet v1 | Jul 30, 2026 |
| Claude-3-5-Sonnet-v2 | Jul 30, 2026 |
| Claude-3-Haiku | Sep 10, 2026 |
| Llama-3-2-1b | Jul 7, 2026 |
| Llama-3-2-3b | Jul 7, 2026 |
| Llama-3-2-11b | Jul 7, 2026 |
| Llama-3-2-90b | Jul 7, 2026 |
| Llama-3-1-405b | Jul 7, 2026 |

### ✨ Added

- **DeepSeek-V3.2** — Updated DeepSeek V3 model; Converse API works, Invoke API has empty response (Converse path recommended)
- **Mistral-Pixtral-Large** — Mistral's vision-capable model; vision via Converse API works, Invoke streaming has empty response
- **Qwen3-VL-235B-A22B** — Qwen3 vision-language model (235B MoE); vision via Converse API
- **Qwen3-Coder-Next** — Qwen3 coding-focused model
- **Kimi-K2.5** — Moonshot AI K2.5 with vision support; vision via Converse API
- **Kimi-K2.5-Thinking** — Kimi K2.5 with reasoning mode and vision support
- **MiniMax-M2.1** — MiniMax M2.1 with internal reasoning
- **MiniMax-M2.5** — MiniMax M2.5 with internal reasoning

### 🐛 Fixed

- **Magistral-Small-2509**: Corrected `vision: false` flag (was incorrectly set to `true`) — vision tests now pass for this model
- **GPT-OSS models**: Corrected stop sequences parameter name from `stop_sequences` to `stop` (GPT-compatible format)

### ⚠️ Known Limitations

- **DeepSeek-V3.2 / Kimi-K2.5 / Qwen3-VL / Mistral-Pixtral-Large**: Invoke API streaming returns empty responses for these models; use Converse API path (`useConverseAPI: true`) for reliable operation.

---

## [2.10.1] - 2026-03-18 (Dependency Updates)

### 🔧 Maintenance

- Updated `@aws-sdk/client-bedrock-runtime` from `3.994.0` to `3.1012.0`
- Resolved 2 security vulnerabilities in `fast-xml-parser` (low + high severity)

---

## [2.10.0] - 2026-02-20 (Claude Opus 4.6 & Sonnet 4.6)

### ✨ Added

- Support for Claude Opus 4.6 and Claude Sonnet 4.6 models
  - Claude-Opus-4-6 (128K max output tokens, vision support, cross-region inference profile)
  - Claude-Sonnet-4-6 (64K max output tokens, vision support, cross-region inference profile)

### ⚙️ Technical Details

- **Model IDs**: `us.anthropic.claude-opus-4-6-v1` and `us.anthropic.claude-sonnet-4-6`
- **Vision Support**: Both models support image inputs
- **Extended Output**: Both models use the `output-128k-2025-02-19` beta header
- **API Compatibility**: Both Invoke API and Converse API paths supported

---

## [2.9.0] - 2026-01-08 (Llama 4 Models)

### ✨ Added

- Support for Llama 4 Scout and Maverick models
  - Llama-4-Scout-17b (vision support, 2K max output tokens)
  - Llama-4-Maverick-17b (vision support, 2K max output tokens)
- First Llama models with multimodal/vision capabilities in this wrapper
- Cross-region inference profile IDs (us.meta.llama4-*)

### ⚙️ Technical Details

- **Vision Support**: Both models support image inputs (first Llama models with vision)
- **API Compatibility**: Both Invoke API and Converse API paths supported
- **Streaming**: Full streaming and non-streaming support
- **Stop Sequences**: Not supported (AWS Bedrock limitation for all Llama models)

## [2.8.0] - 2025-12-05 (New Models: Claude Opus 4.5, Gemma, Kimi, MiniMax, Mistral, Nova)

### ✨ Added

- Support for Claude Opus 4.5 models
  - Claude-4-5-Opus (128K max output tokens, vision support)
  - Claude-4-5-Opus-Thinking (with extended thinking capabilities)
- Support for Amazon Nova 2 Lite model
  - Nova-2-Lite (vision support, 5K max output tokens)
- Support for Qwen3 Next model
  - Qwen3-Next-80B-A3B (MoE architecture, 32K max output tokens)
- Support for new Mistral models (Converse API)
  - Mistral-Large-3 (675B parameters, vision support, 32K max output tokens)
  - Ministral-3-3b (vision support, 8K max output tokens)
  - Ministral-3-8b (vision support, 8K max output tokens)
  - Ministral-3-14b (vision support, 16K max output tokens)
  - Magistral-Small-2509 (text-only, 8K max output tokens)
- Support for Google Gemma 3 models (new provider)
  - Gemma-3-4b (vision support, 8K max output tokens)
  - Gemma-3-12b (vision support, 8K max output tokens)
  - Gemma-3-27b (vision support, 8K max output tokens)
- Support for Moonshot AI Kimi K2 models (new provider)
  - Kimi-K2 (1T total parameters, 32B active MoE, 32K max output tokens)
  - Kimi-K2-Thinking (with reasoning tag preservation)
- Support for MiniMax M2 model (new provider)
  - MiniMax-M2 (230B total parameters, 10B active MoE, 32K max output tokens)

### ⚙️ Technical Details

- **New Model Families**: Google Gemma, Moonshot AI Kimi, MiniMax
- **Vision Support**: All Gemma 3 models, Mistral-Large-3, Ministral 3 series, Nova-2-Lite
- **Thinking Mode**: Kimi-K2-Thinking uses `preserve_reasoning: true` for reasoning tag preservation
- **API Compatibility**: All new models use Converse API (`messages_api: true`)
- **New Mistral Models**: Unlike older Mistral models (Invoke API), new models use Converse API

## [2.7.0] - 2025-11-18 (DeepSeek & Qwen 3)

### ✨ Added

- Support for DeepSeek foundation models
  - DeepSeek-R1 (reasoning model with chain-of-thought capabilities, 8K max output tokens)
  - DeepSeek-V3.1 (hybrid thinking mode for complex reasoning, 8K max output tokens, **Converse API only**)
- Support for Qwen 3 foundation models
  - Qwen3-32B (dense architecture, 32K max output tokens)
  - Qwen3-Coder-30B-A3B (MoE architecture for code generation, 32K max output tokens)
  - Qwen3-235B-A22B-2507 (MoE architecture for general reasoning, 32K max output tokens)
  - Qwen3-Coder-480B-A35B (MoE architecture for advanced software engineering, 32K max output tokens)
- Reasoning content extraction for DeepSeek-R1 via `reasoningContent.reasoningText`
- Stop sequences support (max 10 items) for DeepSeek and Qwen models
- Text-to-text completion with streaming support
- MIT-licensed open weight models for commercial use (DeepSeek)
- `converse_api_only` flag for models that only support Converse API (automatically forces `useConverseAPI = true`)
- Long-context handling support for Qwen 3 (up to 256K tokens natively, 1M with extrapolation)
- Hybrid thinking modes for complex problem-solving vs. fast responses
- Repository-scale code analysis capabilities for Qwen Coder models

### 🤬 Breaking Changes

- Removed `top_p` parameter from all models as it is not fully supported by AWS Bedrock
  - `temperature` should always be used instead

### ⚙️ Technical Details

- **Model Configuration**: All new models use messages API format (OpenAI-compatible)
- **API Compatibility**:
  - Qwen 3 models: Support both Invoke API and Converse API
  - DeepSeek-R1: Supports both Invoke API and Converse API
  - DeepSeek-V3.1: Converse API only (automatically enforced)

## [2.6.2] - 2025-10-16 (Claude Haiku 4.5)

### ✨ Added

- Support for Claude Haiku 4.5 models
  - Claude-4-5-Haiku
  - Claude-4-5-Haiku-Thinking
- Extended thinking support for Haiku 4.5 (first Haiku model with thinking capabilities)
- Vision support for Haiku 4.5 (20MB max image size, JPEG/PNG/GIF/WebP formats)
- 64,000 max output tokens (significant increase from Claude 3.5 Haiku's 8,192)
- Temperature/Top-P mutual exclusion parameter handling for Haiku 4.5 models

## [2.6.1] - 2025-09-30 (Claude Sonnet 4.5)

### ✨ Added

- Support for Claude Sonnet 4.5 models
  - Claude-4-5-Sonnet
  - Claude-4-5-Sonnet-Thinking

## [2.5.0] - 2025-08-12 (Converse API)

### ✨ Added

- Support for Converse API (streaming and non-streaming)

### ⚙️ Technical Details

- **Model Configuration**: All models use standard messages API format
- **API Compatibility**: Supports OpenAI-style requests
- **Response Processing**: Automatic reasoning tag handling based on model variant
- **Streaming Fallback**: Automatic detection and fallback to non-streaming for unsupported models
- **Testing Coverage**: Full integration with existing test suites and interactive example

## [2.4.5] - 2025-08-06 (GPT-OSS Models)

### ✨ Added

- Support for OpenAI GPT-OSS models on AWS Bedrock
  - GPT-OSS-120B (120B parameter open weight model)
  - GPT-OSS-20B (20B parameter open weight model)
  - GPT-OSS-120B-Thinking (with reasoning tag preservation)
  - GPT-OSS-20B-Thinking (with reasoning tag preservation)
- `<reasoning>` tag processing for GPT-OSS thinking variants
  - Regular GPT-OSS models automatically strip `<reasoning>` tags
  - Thinking variants preserve `<reasoning>` tags (similar to Claude's `<think>` tags)
- Non-streaming support for GPT-OSS models (streaming not supported by AWS Bedrock)
- OpenAI-compatible API format with `max_completion_tokens` parameter

### ⚙️ Technical Details

- **Model Configuration**: All GPT-OSS models use standard messages API format
- **API Compatibility**: Supports OpenAI-style requests with Apache 2.0 licensed models
- **Response Processing**: Automatic reasoning tag handling based on model variant
- **Streaming Fallback**: Automatic detection and fallback to non-streaming for unsupported models
- **Testing Coverage**: Full integration with existing test suites and interactive example

## [2.4.4] - 2025-08-05 (Claude 4.1 Opus)

### ✨ Added

- Support for Claude 4.1 Opus models
  - Claude-4-1-Opus
  - Claude-4-1-Opus-Thinking

## [2.4.3] - 2025-07-31 (Stop Sequences Fixes)

### 🛠️ Fixed

- **Critical Discovery**: Removed stop sequences support from Llama models
  - AWS Bedrock does not support stop sequences for Llama models (confirmed via official AWS documentation)
  - Llama models only support: `prompt`, `temperature`, `top_p`, `max_gen_len`, `images`
  - This is an AWS Bedrock limitation, not a wrapper limitation
- Fixed Nova model configuration conflicts that were causing stop sequence inconsistencies
  - Removed conflicting empty `inferenceConfig: {}` from Nova model configurations
- Improved error handling for empty responses when stop sequences trigger early

### 📝 Updated

- **Documentation corrections**
  - Corrected stop sequences support claims (removed "all models support" language)
  - Added accurate model-specific support matrix with sequence limits
  - Added comprehensive stop sequences support table with AWS documentation references
- **Model Support Matrix** now clearly documented:
  - ✅ Claude models: Full support (up to 8,191 sequences)
  - ✅ Nova models: Full support (up to 4 sequences)
  - ✅ Mistral models: Full support (up to 10 sequences)
  - ❌ Llama models: Not supported (AWS Bedrock limitation)

### ⚙️ Technical Details

- Based on comprehensive research of official AWS Bedrock documentation
- All changes maintain full backward compatibility
- Test results show significant improvements in stop sequences reliability for supported models
- Added detailed explanations to help users understand AWS Bedrock's actual capabilities

## [2.4.2] - 2025-07-31 (Stop Sequences Support)

### ✨ Added

- Stop sequences support for compatible models
  - OpenAI-compatible `stop` and `stop_sequences` parameters
  - Automatic string-to-array conversion for compatibility
  - Model-specific parameter mapping (stop_sequences for Claude, stopSequences for Nova, stop for Mistral)
- Enhanced request building logic to include stop sequences in appropriate API formats
- Comprehensive stop sequences testing and validation with `npm run test-stop`

### 🛠️ Fixed

- **Critical Discovery**: Removed stop sequences support from Llama models
  - AWS Bedrock does not support stop sequences for Llama models (confirmed via official documentation)
  - Llama models only support: `prompt`, `temperature`, `top_p`, `max_gen_len`, `images`
  - This is an AWS Bedrock limitation, not a wrapper limitation
- Fixed Nova model configuration conflicts that were causing stop sequence inconsistencies
- Improved error handling for empty responses when stop sequences trigger early

### ⚙️ Technical Details

- **Model Support Matrix**:
  - ✅ Claude models: Full support (up to 8,191 sequences)
  - ✅ Nova models: Full support (up to 4 sequences)
  - ✅ Mistral models: Full support (up to 10 sequences)
  - ❌ Llama models: Not supported (AWS Bedrock limitation)
- Updated request construction for both messages API and prompt-based models
- Supports both single string and array formats for stop sequences
- Maintains full backward compatibility with existing API usage
- Added comprehensive documentation in README.md and CLAUDE.md explaining support limitations

## [2.4.0] - 2025-07-24 (AWS Nova Models)

### ✨ Added

- Support for AWS Nova models
  - Nova-Pro (300K context, multimodal, 5K output tokens)
  - Nova-Lite (300K context, multimodal, optimized for speed)
  - Nova-Micro (128K context, text-only, lowest latency)
- Nova-specific API format handling with schemaVersion "messages-v1"
- Proper inferenceConfig parameter structure for Nova models
- Automatic content array formatting for Nova message compatibility

## [2.3.1] - 2025-05-22 (Claude 4 Opus / Sonnet)

### ✨ Added

- Support for Claude 4 Opus & Claude 4 Sonnet models
  - Claude-4-Opus
  - Claude-4-Opus-Thinking
  - Claude-4-Sonnet
  - Claude-4-Sonnet-Thinking

## [2.3.0] - 2025-02-15 (Claude 3.7 & Image Support)

### ✨ Added

- Support for Claude 3.7 models
  - Claude-3-7-Sonnet
  - Claude-3-7-Sonnet-Thinking
- Image support for compatible Claude models
  - Claude 3.5 Sonnet
  - Claude 3.5 Sonnet v2
  - Claude 3.7 Sonnet
  - Claude 3.7 Sonnet Thinking
- Enhanced message handling for multimodal content
- Documentation for image support usage

### 🔄 Changed

- Updated model configuration for image-capable models
- Improved response handling for multimodal inputs

## [2.2.0] - 2025-01-01 (Llama 3.3 70b)

### ✨ Added

- Support for Llama 3.3 70b

## [2.1.0] - 2024-11-21 (Claude 3.5 Haiku)

### ✨ Added

- Support for Claude 3.5 Haiku

## [2.0.0] - 2024-10-31 (Claude Sonnet & Haiku)

### ✨ Added

- Support for Anthropic Sonnet & Haiku models
  - Claude-3-5-Sonnet-v2
  - Claude-3-5-Sonnet
  - Claude-3-Haiku
- Interactive example script for testing models
- Testing script with streaming and non-streaming support for all models
- Stardardize output to be a string via Streamed and non-Streamed responses
  > **NOTE:** This is a breaking change for previous non-streaming responses. Existing streaming responses will remain unchanged.

### 🔄 Changed

- Complete architecture overhaul for better model support
- Improved message handling with role-based formatting
- Enhanced error handling and response processing
- Standardized model configuration format
- Updated AWS SDK integration

### ⚙️ Technical Details

- Implemented messages API support for compatible models
- Added system message handling as separate field where supported
- Configurable token limits per model
- Flexible response parsing with chunk/non-chunk handling
- Cross-region profile support for certain models

## [1.3.0] - 2024-07-24 (Llama3.2)

### ✨ Added

- Support for Llama 3.2 series models
  - Llama-3-2-1b
  - Llama-3-2-3b
  - Llama-3-2-11b
  - Llama-3-2-90b

## [1.1.0] - 2024-07-24 (Llama3.1)

### ✨ Added

- Support for Llama 3.1 series models
  - Llama-3-1-8b
  - Llama-3-1-70b

## [1.0.14] - 2024-05-06 (Initial Stable Release)

### ✨ Added

- Initial stablerelease of Bedrock Wrapper
- Basic AWS Bedrock integration
- OpenAI-compatible API object support
- Basic model support
  - Llama-3-8b
  - Llama-3-70b
  - Mistral-7b
  - Mixtral-8x7b
  - Mistral-Large
