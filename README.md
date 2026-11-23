# 🪨 Bedrock Wrapper

Bedrock Wrapper is an npm package that simplifies the integration of existing OpenAI-compatible API objects with AWS Bedrock's serverless inference LLMs.  Follow the steps below to integrate into your own application, or alternativly use the 🔀 [Bedrock Proxy Endpoint](https://github.com/jparkerweb/bedrock-proxy-endpoint) project to spin up your own custom OpenAI server endpoint for even easier inference (using the standard `baseUrl`, and `apiKey` params).

![bedrock-wrapper](https://raw.githubusercontent.com/jparkerweb/bedrock-wrapper/refs/heads/main/docs/bedrock-wrapper.jpg)

---

### Maintained by
<a href="https://www.equilllabs.com">
  <img src="https://raw.githubusercontent.com/jparkerweb/eQuill-Labs/refs/heads/main/src/static/images/logo-text-outline.png" alt="eQuill Labs" height="40">
</a>

---

### Install

- install package: `npm install bedrock-wrapper`

---

### Usage

1. import `bedrockWrapper`  
    ```javascript
    import { bedrockWrapper } from "bedrock-wrapper";
    ```

2. create an `awsCreds` object and fill in your AWS credentials  
    ```javascript
    const awsCreds = {
        region: AWS_REGION,
        accessKeyId: AWS_ACCESS_KEY_ID,
        secretAccessKey: AWS_SECRET_ACCESS_KEY,
    };
    ```

3. clone your openai chat completions object into `openaiChatCompletionsCreateObject` or create a new one and edit the values  
    ```javascript
    const openaiChatCompletionsCreateObject = {
        "messages": messages,
        "model": "Claude-Sonnet-4-6",
        "max_tokens": LLM_MAX_GEN_TOKENS,
        "stream": true,
        "temperature": LLM_TEMPERATURE,
        "stop_sequences": ["STOP", "END"], // Optional: sequences that will stop generation
    };
    ```

    the `messages` variable should be in openai's role/content format (not all models support system prompts)
    ```javascript
    messages = [
        {
            role: "system",
            content: "You are a helpful AI assistant that follows instructions extremely well. Answer the user questions accurately. Think step by step before answering the question. You will get a $100 tip if you provide the correct answer.",
        },
        {
            role: "user",
            content: "Describe why openai api standard used by lots of serverless LLM api providers is better than aws bedrock invoke api offered by aws bedrock. Limit your response to five sentences.",
        },
        {
            role: "assistant",
            content: "",
        },
    ]
    ```

    ***the `model` value should be the corresponding `modelName` value in the `bedrock_models` section below (see Supported Models below)***

4. call the `bedrockWrapper` function and pass in the previously defined `awsCreds` and `openaiChatCompletionsCreateObject` objects  
    ```javascript
    // create a variable to hold the complete response
    let completeResponse = "";
    // invoke the streamed bedrock api response
    for await (const chunk of bedrockWrapper(awsCreds, openaiChatCompletionsCreateObject)) {
        completeResponse += chunk;
        // ---------------------------------------------------
        // -- each chunk is streamed as it is received here --
        // ---------------------------------------------------
        process.stdout.write(chunk); // ⇠ do stuff with the streamed chunk
    }
    // console.log(`\n\completeResponse:\n${completeResponse}\n`); // ⇠ optional do stuff with the complete response returned from the API reguardless of stream or not
    ```

    if calling the unstreamed version you can call bedrockWrapper like this  
    ```javascript
    // create a variable to hold the complete response
    let completeResponse = "";
    if (!openaiChatCompletionsCreateObject.stream){ // invoke the unstreamed bedrock api response
        const response = await bedrockWrapper(awsCreds, openaiChatCompletionsCreateObject);
        for await (const data of response) {
            completeResponse += data;
        }
        // ----------------------------------------------------
        // -- unstreamed complete response is available here --
        // ----------------------------------------------------
        console.log(`\n\completeResponse:\n${completeResponse}\n`); // ⇠ do stuff with the complete response
    }

5. **NEW: Using the Converse API (optional)**
    
    You can now optionally use AWS Bedrock's Converse API instead of the Invoke API by passing `useConverseAPI: true` in the options parameter:
    ```javascript
    // Use the Converse API for unified request/response format across all models
    for await (const chunk of bedrockWrapper(awsCreds, openaiChatCompletionsCreateObject, { useConverseAPI: true })) {
        completeResponse += chunk;
        process.stdout.write(chunk);
    }
    ```
    
    The Converse API provides:
    - **Consistent API**: Single request/response format across all models
    - **Simplified conversation management**: Better handling of multi-turn conversations
    - **System prompts**: Cleaner separation of system instructions
    - **Tool use support**: Native support for function calling (where supported)
    - **Unified multimodal**: Consistent handling of text and image inputs

    **Note**: Some models only support the Converse API and will automatically use it regardless of the `useConverseAPI` flag:
    - DeepSeek-V3.1
    - GPT-5.x / GPT-6.x, Grok-4.x, Kimi-K3 / K3.1 (these also reject `temperature`; the wrapper omits it automatically)
    - GPT-5.x / GPT-6.x, Grok-4.x, Kimi-K3 / K3.1 (these also reject `temperature`; the wrapper omits it automatically)
    - GPT-5.x / GPT-6.x, Grok-4.x, Kimi-K3 / K3.1 (these also reject `temperature`; the wrapper omits it automatically)
    - GPT-5.x / GPT-6.x, Grok-4.x, Kimi-K3 / K3.1 (these also reject `temperature`; the wrapper omits it automatically)

---

### Supported Models

| modelName                  | AWS Model Id                                    | Image |
|----------------------------|-------------------------------------------------|-------|
| Claude-Fable-5-2           | us.anthropic.claude-fable-5-2                   |  ✅   |
| Claude-Fable-5-2-Thinking  | us.anthropic.claude-fable-5-2                   |  ✅   |
| Claude-Fable-5-1           | us.anthropic.claude-fable-5-1                   |  ✅   |
| Claude-Fable-5-1-Thinking  | us.anthropic.claude-fable-5-1                   |  ✅   |
| Claude-Fable-5             | us.anthropic.claude-fable-5                     |  ✅   |
| Claude-Fable-5-Thinking    | us.anthropic.claude-fable-5                     |  ✅   |
| Claude-Opus-5-5            | us.anthropic.claude-opus-5-5                    |  ✅   |
| Claude-Opus-5-5-Thinking   | us.anthropic.claude-opus-5-5                    |  ✅   |
| Claude-Opus-5              | us.anthropic.claude-opus-5                      |  ✅   |
| Claude-Opus-5-Thinking     | us.anthropic.claude-opus-5                      |  ✅   |
| Claude-Opus-4-8            | us.anthropic.claude-opus-4-8                    |  ✅   |
| Claude-Opus-4-8-Thinking   | us.anthropic.claude-opus-4-8                    |  ✅   |
| Claude-Sonnet-5-5          | us.anthropic.claude-sonnet-5-5                  |  ✅   |
| Claude-Sonnet-5-5-Thinking | us.anthropic.claude-sonnet-5-5                  |  ✅   |
| Claude-Sonnet-5            | us.anthropic.claude-sonnet-5                    |  ✅   |
| Claude-Sonnet-5-Thinking   | us.anthropic.claude-sonnet-5                    |  ✅   |
| Claude-Haiku-5-5           | us.anthropic.claude-haiku-5-5                   |  ✅   |
| Claude-Haiku-5-5-Thinking  | us.anthropic.claude-haiku-5-5                   |  ✅   |
| Claude-Opus-4-7            | us.anthropic.claude-opus-4-7                    |  ✅   |
| Claude-Opus-4-7-Thinking   | us.anthropic.claude-opus-4-7                    |  ✅   |
| Claude-Opus-4-6            | us.anthropic.claude-opus-4-6-v1                 |  ✅   |
| Claude-Sonnet-4-6          | us.anthropic.claude-sonnet-4-6                  |  ✅   |
| Claude-4-5-Opus            | global.anthropic.claude-opus-4-5-20251101-v1:0  |  ✅   |
| Claude-4-5-Opus-Thinking   | global.anthropic.claude-opus-4-5-20251101-v1:0  |  ✅   |
| Claude-4-5-Haiku           | global.anthropic.claude-haiku-4-5-20251001-v1:0 |  ✅   |
| Claude-4-5-Haiku-Thinking  | global.anthropic.claude-haiku-4-5-20251001-v1:0 |  ✅   |
| Nova-Pro                   | us.amazon.nova-pro-v1:0                         |  ✅   |
| Nova-Lite                  | us.amazon.nova-lite-v1:0                        |  ✅   |
| Nova-2-Lite                | us.amazon.nova-2-lite-v1:0                      |  ✅   |
| Nova-Micro                 | us.amazon.nova-micro-v1:0                       |  ❌   |
| GPT-OSS-120B               | openai.gpt-oss-120b-1:0                         |  ❌   |
| GPT-OSS-20B                | openai.gpt-oss-20b-1:0                          |  ❌   |
| GPT-OSS-120B-Thinking      | openai.gpt-oss-120b-1:0                         |  ❌   |
| GPT-OSS-20B-Thinking       | openai.gpt-oss-20b-1:0                          |  ❌   |
| Mistral-Large-3            | mistral.mistral-large-3-675b-instruct           |  ✅   |
| Mistral-Pixtral-Large      | us.mistral.pixtral-large-2502-v1:0              |  ✅   |
| Ministral-3-3b             | mistral.ministral-3-3b-instruct                 |  ✅   |
| Ministral-3-8b             | mistral.ministral-3-8b-instruct                 |  ✅   |
| Ministral-3-14b            | mistral.ministral-3-14b-instruct                |  ✅   |
| Magistral-Small-2509       | mistral.magistral-small-2509                    |  ✅   |
| Qwen3-32B                  | qwen.qwen3-32b-v1:0                             |  ❌   |
| Qwen3-Coder-30B-A3B        | qwen.qwen3-coder-30b-a3b-v1:0                   |  ❌   |
| Qwen3-235B-A22B-2507       | qwen.qwen3-235b-a22b-2507-v1:0                  |  ❌   |
| Qwen3-Coder-480B-A35B      | qwen.qwen3-coder-480b-a35b-v1:0                 |  ❌   |
| Qwen3-Next-80B-A3B         | qwen.qwen3-next-80b-a3b                         |  ❌   |
| Qwen3-VL-235B-A22B         | qwen.qwen3-vl-235b-a22b                         |  ✅   |
| DeepSeek-V3.1              | deepseek.v3-v1:0                                |  ❌   |
| DeepSeek-V3.2              | deepseek.v3.2                                   |  ❌   |
| Gemma-3-4b                 | google.gemma-3-4b-it                            |  ✅   |
| Gemma-3-12b                | google.gemma-3-12b-it                           |  ✅   |
| Gemma-3-27b                | google.gemma-3-27b-it                           |  ✅   |
| Kimi-K2                    | moonshot.kimi-k2-thinking                       |  ❌   |
| Kimi-K2-Thinking           | moonshot.kimi-k2-thinking                       |  ❌   |
| Kimi-K2.5                  | moonshotai.kimi-k2.5                            |  ✅   |
| Kimi-K2.5-Thinking         | moonshotai.kimi-k2.5                            |  ✅   |
| MiniMax-M2                 | minimax.minimax-m2                              |  ❌   |
| MiniMax-M2.1               | minimax.minimax-m2.1                            |  ❌   |
| MiniMax-M2.5               | minimax.minimax-m2.5                            |  ❌   |
| Nemotron-Super-3-120B      | nvidia.nemotron-super-3-120b                    |  ❌   |
| Nemotron-Nano-12B-v2       | nvidia.nemotron-nano-12b-v2                     |  ✅   |
| Nemotron-Nano-9B-v2        | nvidia.nemotron-nano-9b-v2                      |  ❌   |
| Nemotron-Nano-3-30B        | nvidia.nemotron-nano-3-30b                      |  ❌   |
| GLM-4.7                    | zai.glm-4.7                                     |  ❌   |
| GLM-4.7-Flash              | zai.glm-4.7-flash                               |  ❌   |
| GLM-5                      | zai.glm-5                                       |  ❌   |
| Palmyra-Vision-7B          | writer.palmyra-vision-7b                        |  ✅   |
| GPT-5.4                    | us.openai.gpt-5.4                               |  ✅   |
| GPT-5.5                    | us.openai.gpt-5.5                               |  ✅   |
| GPT-5.6-Luna               | us.openai.gpt-5.6-luna                          |  ✅   |
| GPT-5.6-Sol                | us.openai.gpt-5.6-sol                           |  ✅   |
| GPT-5.6-Terra              | us.openai.gpt-5.6-terra                         |  ✅   |
| GPT-6-Astra                | us.openai.gpt-6-astra                           |  ✅   |
| GPT-6-Luna                 | us.openai.gpt-6-luna                            |  ✅   |
| GPT-6-Sol                  | us.openai.gpt-6-sol                             |  ✅   |
| GPT-6.1-Sol                | us.openai.gpt-6.1-sol                           |  ✅   |
| GPT-6.1-Terra              | us.openai.gpt-6.1-terra                         |  ✅   |
| GPT-6.2-Astra              | us.openai.gpt-6.2-astra                         |  ✅   |
| GPT-6.2-Sol                | us.openai.gpt-6.2-sol                           |  ✅   |
| Grok-4.6                   | us.xai.grok-4.6                                 |  ✅   |
| Grok-4.7                   | us.xai.grok-4.7                                 |  ✅   |
| Kimi-K3                    | us.moonshotai.kimi-k3                           |  ✅   |
| Kimi-K3.1                  | us.moonshotai.kimi-k3.1                         |  ✅   |
| GLM-5.3                    | us.zai.glm-5.3                                  |  ❌   |
| Devstral-2-123B            | mistral.devstral-2-123b                         |  ❌   |
| GPT-OSS-Safeguard-120B     | openai.gpt-oss-safeguard-120b                   |  ❌   |
| GPT-OSS-Safeguard-20B      | openai.gpt-oss-safeguard-20b                    |  ❌   |

To return the list progrmatically you can import and call `listBedrockWrapperSupportedModels`:  
```javascript
import { listBedrockWrapperSupportedModels } from 'bedrock-wrapper';
console.log(`\nsupported models:\n${JSON.stringify(await listBedrockWrapperSupportedModels())}\n`);
```

Additional Bedrock model support can be added.  
Please modify the `bedrock_models.js` file and submit a PR 🏆 or create an Issue.

---

### Thinking Models

Some models support extended reasoning capabilities through "thinking mode". These models include:
- **Claude models**: every `Claude-*-Thinking` entry (e.g. Claude-Opus-4-7-Thinking, Claude-4-5-Opus-Thinking). Claude 5.x / Fable / Opus 4.8 Thinking entries use adaptive thinking (the model decides its own reasoning budget)
- **GPT-OSS models**: GPT-OSS-120B-Thinking, GPT-OSS-20B-Thinking
- **Kimi models**: Kimi-K2-Thinking (preserves reasoning tags in output)

To use thinking mode and see the model's reasoning process, set `include_thinking_data: true` in your request:

```javascript
const openaiChatCompletionsCreateObject = {
    "messages": messages,
    "model": "Claude-Opus-4-7-Thinking",
    "max_tokens": 4000,
    "stream": true,
    "temperature": 1.0, // Thinking models require temperature of 1.0
    "include_thinking_data": true // Enable thinking output
};

let completeResponse = "";
for await (const chunk of bedrockWrapper(awsCreds, openaiChatCompletionsCreateObject)) {
    completeResponse += chunk;
    process.stdout.write(chunk); // Shows both thinking and response
}
```

**Features:**
- Thinking content appears in `<think>...</think>` tags for Claude models
- Thinking content appears in `<reasoning>...</reasoning>` tags for GPT-OSS models
- Temperature is automatically set to 1.0 for optimal thinking performance
- Budget tokens are automatically calculated based on max_tokens

---

### Image Support

For models with image support (Claude 4+ series including Claude Opus 4.6, Claude Sonnet 4.6, Claude 4.5 Opus, Claude 4.5 Haiku, Nova Pro, Nova Lite, Nova 2 Lite, Mistral Large 3, Ministral 3 series, Gemma 3 series, and Kimi, GPT-5/6 and Grok models), you can include images in your messages using the following format (not all models support system prompts):

```javascript
messages = [
    {
        role: "system",
        content: "You are a helpful AI assistant that can analyze images.",
    },
    {
        role: "user",
        content: [
            { type: "text", text: "What's in this image?" },
            { 
                type: "image_url", 
                image_url: {
                    url: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEA..." // base64 encoded image
                }
            }
        ]
    }
]
```

You can also use a direct URL to an image instead of base64 encoding:

```javascript
messages = [
    {
        role: "user",
        content: [
            { type: "text", text: "Describe this image in detail." },
            { 
                type: "image_url", 
                image_url: {
                    url: "https://example.com/path/to/image.jpg" // direct URL to image
                }
            }
        ]
    }
]
```

You can include multiple images in a single message by adding more image_url objects to the content array.

---

### Stop Sequences

Stop sequences are custom text sequences that cause the model to stop generating text. This is useful for controlling where the model stops its response.

```javascript
const openaiChatCompletionsCreateObject = {
    "messages": messages,
    "model": "Claude-3-5-Sonnet",
    "max_tokens": 100,
    "stop_sequences": ["STOP", "END", "\n\n"], // Array of stop sequences
    // OR use single string format:
    // "stop": "STOP"
};
```

**Model Support:**
- ✅ **Claude models**: Fully supported (up to 8,191 sequences)
- ✅ **Nova models**: Fully supported (up to 4 sequences)
- ✅ **GPT-OSS models**: Fully supported
- ✅ **Mistral models**: Fully supported (up to 10 sequences)
- ✅ **Qwen models**: Fully supported
- ✅ **Gemma models**: Fully supported
- ✅ **Kimi models**: Fully supported
- ✅ **MiniMax models**: Fully supported
- ❌ **Llama models**: not in the catalog (Bedrock LEGACY)

**Features:**
- Compatible with OpenAI's `stop` parameter (single string or array)
- Also accepts `stop_sequences` parameter for explicit usage
- Automatic conversion between string and array formats
- Model-specific parameter mapping handled automatically

**Example Usage:**
```javascript
// Stop generation when model tries to output "7"
const result = await bedrockWrapper(awsCreds, {
    messages: [{ role: "user", content: "Count from 1 to 10" }],
    model: "Claude-3-5-Sonnet",  // Use Claude, Nova, Mistral, or Qwen models
    stop_sequences: ["7"]
});
// Response: "1, 2, 3, 4, 5, 6," (stops before "7")

// Note: Llama models will ignore stop sequences due to AWS Bedrock limitations
```

---

### Parameter Restrictions

Some AWS Bedrock models have specific parameter restrictions that are automatically handled by the wrapper:

#### Claude 4+ Models (Temperature/Top-P Mutual Exclusion)

**Affected Models:**
- Claude-Opus-4-6
- Claude-Sonnet-4-6
- Claude-4-5-Opus & Claude-4-5-Opus-Thinking
- Claude-4-5-Haiku & Claude-4-5-Haiku-Thinking
- Claude-4-Sonnet & Claude-4-Sonnet-Thinking
- Claude-4-Opus & Claude-4-Opus-Thinking

---

### 🧪 Testing

The package includes comprehensive test suites to verify functionality:

```bash
# Test all models with the Both APIs (Comparison)
npm run test

# Test all models with the Invoke API
npm run test:invoke

# Test all models with the Converse API
npm run test:converse

# Test vision/multimodal capabilities with Both APIs (Comparison)
npm run test-vision

# Test vision/multimodal capabilities with Invoke API
npm run test-vision:invoke

# Test vision/multimodal capabilities with Converse API
npm run test-vision:converse

# Test stop sequences functionality with Both APIs (Comparison)
npm run test-stop

# Test stop sequences functionality with Invoke API
npm run test-stop:invoke

# Test stop sequences functionality with Converse API
npm run test-stop:converse

# Test Converse API specifically
npm run test-converse

# Run all test suites
npm run test:all

# Interactive testing
npm run interactive
```

---

### 📢 P.S.

In case you missed it at the beginning of this doc, for an even easier setup, use the 🔀 [Bedrock Proxy Endpoint](https://github.com/jparkerweb/bedrock-proxy-endpoint) project to spin up your own custom OpenAI server endpoint (using the standard `baseUrl`, and `apiKey` params).

![bedrock-proxy-endpoing](./docs/bedrock-proxy-endpoint.jpg)

---

### 📚 References

- [AWS Meta Llama Models User Guide](https://docs.aws.amazon.com/bedrock/latest/userguide/model-parameters-meta.html)
- [AWS Mistral Models User Guide](https://docs.aws.amazon.com/bedrock/latest/userguide/model-parameters-mistral.html)
- [OpenAI API](https://platform.openai.com/docs/api-reference/chat/create)
- [AWS Bedrock](https://aws.amazon.com/bedrock/)
- [AWS SDK for JavaScript](https://aws.amazon.com/sdk-for-javascript/)

---

Please consider sending me a tip to support my work 😀
# [🍵 tip me here](https://ko-fi.com/jparkerweb)
