// Description: This file contains the model configurations

// NOTE: Not all models are available in all regions.
//       Check the bedrock documentation for availability.
//       The Llama 3.2 modelId's reference cross-region profile ids.
//       https://us-west-2.console.aws.amazon.com/bedrock/home?region=us-west-2#/cross-region-inference

export const bedrock_models = [
    {
        // ======================
        // == Claude Fable 5.2 ==
        // ======================
        "modelName":                     "Claude-Fable-5-2",
        "modelId":                       "us.anthropic.claude-fable-5-2",  // cross-region inference profile
        "vision":                        true,
        "messages_api":                  true,
        "temperature_unsupported":       true,
        "system_as_separate_field":      true,
        "display_role_names":            true,
        "max_tokens_param_name":         "max_tokens",
        "max_supported_response_tokens": 131072,
        "stop_sequences_param_name":     "stop_sequences",
        "response_chunk_element":        "delta.text",
        "response_nonchunk_element":     "content[0].text",
        "thinking_response_chunk_element": "delta.thinking",
        "thinking_response_nonchunk_element": "content[0].thinking",
        "special_request_schema": {
            "anthropic_version": "bedrock-2023-05-31",
            "anthropic_beta": ["output-128k-2025-02-19"],
        },
        "image_support": {
            "max_image_size": 20971520,
            "supported_formats": ["jpeg", "png", "gif", "webp"],
            "max_images_per_request": 10
        }
    },
    {
        // ===============================
        // == Claude Fable 5.2 Thinking ==
        // ===============================
        "modelName":                     "Claude-Fable-5-2-Thinking",
        "modelId":                       "us.anthropic.claude-fable-5-2",  // cross-region inference profile
        "vision":                        true,
        "messages_api":                  true,
        "temperature_unsupported":       true,
        "system_as_separate_field":      true,
        "display_role_names":            true,
        "max_tokens_param_name":         "max_tokens",
        "max_supported_response_tokens": 131072,
        "stop_sequences_param_name":     "stop_sequences",
        "response_chunk_element":        "delta.text",
        "response_nonchunk_element":     "content[0].text",
        "thinking_response_chunk_element": "delta.thinking",
        "thinking_response_nonchunk_element": "content[0].thinking",
        "special_request_schema": {
            "anthropic_version": "bedrock-2023-05-31",
            "anthropic_beta": ["output-128k-2025-02-19"],
            "thinking": {
                "type": "adaptive"
            },
        },
        "image_support": {
            "max_image_size": 20971520,
            "supported_formats": ["jpeg", "png", "gif", "webp"],
            "max_images_per_request": 10
        }
    },
    {
        // ======================
        // == Claude Fable 5.1 ==
        // ======================
        "modelName":                     "Claude-Fable-5-1",
        "modelId":                       "us.anthropic.claude-fable-5-1",  // cross-region inference profile
        "vision":                        true,
        "messages_api":                  true,
        "temperature_unsupported":       true,
        "system_as_separate_field":      true,
        "display_role_names":            true,
        "max_tokens_param_name":         "max_tokens",
        "max_supported_response_tokens": 131072,
        "stop_sequences_param_name":     "stop_sequences",
        "response_chunk_element":        "delta.text",
        "response_nonchunk_element":     "content[0].text",
        "thinking_response_chunk_element": "delta.thinking",
        "thinking_response_nonchunk_element": "content[0].thinking",
        "special_request_schema": {
            "anthropic_version": "bedrock-2023-05-31",
            "anthropic_beta": ["output-128k-2025-02-19"],
        },
        "image_support": {
            "max_image_size": 20971520,
            "supported_formats": ["jpeg", "png", "gif", "webp"],
            "max_images_per_request": 10
        }
    },
    {
        // ===============================
        // == Claude Fable 5.1 Thinking ==
        // ===============================
        "modelName":                     "Claude-Fable-5-1-Thinking",
        "modelId":                       "us.anthropic.claude-fable-5-1",  // cross-region inference profile
        "vision":                        true,
        "messages_api":                  true,
        "temperature_unsupported":       true,
        "system_as_separate_field":      true,
        "display_role_names":            true,
        "max_tokens_param_name":         "max_tokens",
        "max_supported_response_tokens": 131072,
        "stop_sequences_param_name":     "stop_sequences",
        "response_chunk_element":        "delta.text",
        "response_nonchunk_element":     "content[0].text",
        "thinking_response_chunk_element": "delta.thinking",
        "thinking_response_nonchunk_element": "content[0].thinking",
        "special_request_schema": {
            "anthropic_version": "bedrock-2023-05-31",
            "anthropic_beta": ["output-128k-2025-02-19"],
            "thinking": {
                "type": "adaptive"
            },
        },
        "image_support": {
            "max_image_size": 20971520,
            "supported_formats": ["jpeg", "png", "gif", "webp"],
            "max_images_per_request": 10
        }
    },
    {
        // ====================
        // == Claude Fable 5 ==
        // ====================
        "modelName":                     "Claude-Fable-5",
        "modelId":                       "us.anthropic.claude-fable-5",  // cross-region inference profile
        "vision":                        true,
        "messages_api":                  true,
        "temperature_unsupported":       true,
        "system_as_separate_field":      true,
        "display_role_names":            true,
        "max_tokens_param_name":         "max_tokens",
        "max_supported_response_tokens": 131072,
        "stop_sequences_param_name":     "stop_sequences",
        "response_chunk_element":        "delta.text",
        "response_nonchunk_element":     "content[0].text",
        "thinking_response_chunk_element": "delta.thinking",
        "thinking_response_nonchunk_element": "content[0].thinking",
        "special_request_schema": {
            "anthropic_version": "bedrock-2023-05-31",
            "anthropic_beta": ["output-128k-2025-02-19"],
        },
        "image_support": {
            "max_image_size": 20971520,
            "supported_formats": ["jpeg", "png", "gif", "webp"],
            "max_images_per_request": 10
        }
    },
    {
        // =============================
        // == Claude Fable 5 Thinking ==
        // =============================
        "modelName":                     "Claude-Fable-5-Thinking",
        "modelId":                       "us.anthropic.claude-fable-5",  // cross-region inference profile
        "vision":                        true,
        "messages_api":                  true,
        "temperature_unsupported":       true,
        "system_as_separate_field":      true,
        "display_role_names":            true,
        "max_tokens_param_name":         "max_tokens",
        "max_supported_response_tokens": 131072,
        "stop_sequences_param_name":     "stop_sequences",
        "response_chunk_element":        "delta.text",
        "response_nonchunk_element":     "content[0].text",
        "thinking_response_chunk_element": "delta.thinking",
        "thinking_response_nonchunk_element": "content[0].thinking",
        "special_request_schema": {
            "anthropic_version": "bedrock-2023-05-31",
            "anthropic_beta": ["output-128k-2025-02-19"],
            "thinking": {
                "type": "adaptive"
            },
        },
        "image_support": {
            "max_image_size": 20971520,
            "supported_formats": ["jpeg", "png", "gif", "webp"],
            "max_images_per_request": 10
        }
    },
    {
        // =====================
        // == Claude Opus 5.5 ==
        // =====================
        "modelName":                     "Claude-Opus-5-5",
        "modelId":                       "us.anthropic.claude-opus-5-5",  // cross-region inference profile
        "vision":                        true,
        "messages_api":                  true,
        "temperature_unsupported":       true,
        "system_as_separate_field":      true,
        "display_role_names":            true,
        "max_tokens_param_name":         "max_tokens",
        "max_supported_response_tokens": 131072,
        "stop_sequences_param_name":     "stop_sequences",
        "response_chunk_element":        "delta.text",
        "response_nonchunk_element":     "content[0].text",
        "thinking_response_chunk_element": "delta.thinking",
        "thinking_response_nonchunk_element": "content[0].thinking",
        "special_request_schema": {
            "anthropic_version": "bedrock-2023-05-31",
            "anthropic_beta": ["output-128k-2025-02-19"],
        },
        "image_support": {
            "max_image_size": 20971520,
            "supported_formats": ["jpeg", "png", "gif", "webp"],
            "max_images_per_request": 10
        }
    },
    {
        // ==============================
        // == Claude Opus 5.5 Thinking ==
        // ==============================
        "modelName":                     "Claude-Opus-5-5-Thinking",
        "modelId":                       "us.anthropic.claude-opus-5-5",  // cross-region inference profile
        "vision":                        true,
        "messages_api":                  true,
        "temperature_unsupported":       true,
        "system_as_separate_field":      true,
        "display_role_names":            true,
        "max_tokens_param_name":         "max_tokens",
        "max_supported_response_tokens": 131072,
        "stop_sequences_param_name":     "stop_sequences",
        "response_chunk_element":        "delta.text",
        "response_nonchunk_element":     "content[0].text",
        "thinking_response_chunk_element": "delta.thinking",
        "thinking_response_nonchunk_element": "content[0].thinking",
        "special_request_schema": {
            "anthropic_version": "bedrock-2023-05-31",
            "anthropic_beta": ["output-128k-2025-02-19"],
            "thinking": {
                "type": "adaptive"
            },
        },
        "image_support": {
            "max_image_size": 20971520,
            "supported_formats": ["jpeg", "png", "gif", "webp"],
            "max_images_per_request": 10
        }
    },
    {
        // ===================
        // == Claude Opus 5 ==
        // ===================
        "modelName":                     "Claude-Opus-5",
        "modelId":                       "us.anthropic.claude-opus-5",  // cross-region inference profile
        "vision":                        true,
        "messages_api":                  true,
        "temperature_unsupported":       true,
        "system_as_separate_field":      true,
        "display_role_names":            true,
        "max_tokens_param_name":         "max_tokens",
        "max_supported_response_tokens": 131072,
        "stop_sequences_param_name":     "stop_sequences",
        "response_chunk_element":        "delta.text",
        "response_nonchunk_element":     "content[0].text",
        "thinking_response_chunk_element": "delta.thinking",
        "thinking_response_nonchunk_element": "content[0].thinking",
        "special_request_schema": {
            "anthropic_version": "bedrock-2023-05-31",
            "anthropic_beta": ["output-128k-2025-02-19"],
        },
        "image_support": {
            "max_image_size": 20971520,
            "supported_formats": ["jpeg", "png", "gif", "webp"],
            "max_images_per_request": 10
        }
    },
    {
        // ============================
        // == Claude Opus 5 Thinking ==
        // ============================
        "modelName":                     "Claude-Opus-5-Thinking",
        "modelId":                       "us.anthropic.claude-opus-5",  // cross-region inference profile
        "vision":                        true,
        "messages_api":                  true,
        "temperature_unsupported":       true,
        "system_as_separate_field":      true,
        "display_role_names":            true,
        "max_tokens_param_name":         "max_tokens",
        "max_supported_response_tokens": 131072,
        "stop_sequences_param_name":     "stop_sequences",
        "response_chunk_element":        "delta.text",
        "response_nonchunk_element":     "content[0].text",
        "thinking_response_chunk_element": "delta.thinking",
        "thinking_response_nonchunk_element": "content[0].thinking",
        "special_request_schema": {
            "anthropic_version": "bedrock-2023-05-31",
            "anthropic_beta": ["output-128k-2025-02-19"],
            "thinking": {
                "type": "adaptive"
            },
        },
        "image_support": {
            "max_image_size": 20971520,
            "supported_formats": ["jpeg", "png", "gif", "webp"],
            "max_images_per_request": 10
        }
    },
    {
        // =====================
        // == Claude Opus 4.8 ==
        // =====================
        "modelName":                     "Claude-Opus-4-8",
        "modelId":                       "us.anthropic.claude-opus-4-8",  // cross-region inference profile
        "vision":                        true,
        "messages_api":                  true,
        "temperature_unsupported":       true,
        "system_as_separate_field":      true,
        "display_role_names":            true,
        "max_tokens_param_name":         "max_tokens",
        "max_supported_response_tokens": 131072,
        "stop_sequences_param_name":     "stop_sequences",
        "response_chunk_element":        "delta.text",
        "response_nonchunk_element":     "content[0].text",
        "thinking_response_chunk_element": "delta.thinking",
        "thinking_response_nonchunk_element": "content[0].thinking",
        "special_request_schema": {
            "anthropic_version": "bedrock-2023-05-31",
            "anthropic_beta": ["output-128k-2025-02-19"],
        },
        "image_support": {
            "max_image_size": 20971520,
            "supported_formats": ["jpeg", "png", "gif", "webp"],
            "max_images_per_request": 10
        }
    },
    {
        // ==============================
        // == Claude Opus 4.8 Thinking ==
        // ==============================
        "modelName":                     "Claude-Opus-4-8-Thinking",
        "modelId":                       "us.anthropic.claude-opus-4-8",  // cross-region inference profile
        "vision":                        true,
        "messages_api":                  true,
        "temperature_unsupported":       true,
        "system_as_separate_field":      true,
        "display_role_names":            true,
        "max_tokens_param_name":         "max_tokens",
        "max_supported_response_tokens": 131072,
        "stop_sequences_param_name":     "stop_sequences",
        "response_chunk_element":        "delta.text",
        "response_nonchunk_element":     "content[0].text",
        "thinking_response_chunk_element": "delta.thinking",
        "thinking_response_nonchunk_element": "content[0].thinking",
        "special_request_schema": {
            "anthropic_version": "bedrock-2023-05-31",
            "anthropic_beta": ["output-128k-2025-02-19"],
            "thinking": {
                "type": "adaptive"
            },
        },
        "image_support": {
            "max_image_size": 20971520,
            "supported_formats": ["jpeg", "png", "gif", "webp"],
            "max_images_per_request": 10
        }
    },
    {
        // =======================
        // == Claude Sonnet 5.5 ==
        // =======================
        "modelName":                     "Claude-Sonnet-5-5",
        "modelId":                       "us.anthropic.claude-sonnet-5-5",  // cross-region inference profile
        "vision":                        true,
        "messages_api":                  true,
        "temperature_unsupported":       true,
        "system_as_separate_field":      true,
        "display_role_names":            true,
        "max_tokens_param_name":         "max_tokens",
        "max_supported_response_tokens": 65536,
        "stop_sequences_param_name":     "stop_sequences",
        "response_chunk_element":        "delta.text",
        "response_nonchunk_element":     "content[0].text",
        "thinking_response_chunk_element": "delta.thinking",
        "thinking_response_nonchunk_element": "content[0].thinking",
        "special_request_schema": {
            "anthropic_version": "bedrock-2023-05-31",
            "anthropic_beta": ["output-128k-2025-02-19"],
        },
        "image_support": {
            "max_image_size": 20971520,
            "supported_formats": ["jpeg", "png", "gif", "webp"],
            "max_images_per_request": 10
        }
    },
    {
        // ================================
        // == Claude Sonnet 5.5 Thinking ==
        // ================================
        "modelName":                     "Claude-Sonnet-5-5-Thinking",
        "modelId":                       "us.anthropic.claude-sonnet-5-5",  // cross-region inference profile
        "vision":                        true,
        "messages_api":                  true,
        "temperature_unsupported":       true,
        "system_as_separate_field":      true,
        "display_role_names":            true,
        "max_tokens_param_name":         "max_tokens",
        "max_supported_response_tokens": 65536,
        "stop_sequences_param_name":     "stop_sequences",
        "response_chunk_element":        "delta.text",
        "response_nonchunk_element":     "content[0].text",
        "thinking_response_chunk_element": "delta.thinking",
        "thinking_response_nonchunk_element": "content[0].thinking",
        "special_request_schema": {
            "anthropic_version": "bedrock-2023-05-31",
            "anthropic_beta": ["output-128k-2025-02-19"],
            "thinking": {
                "type": "adaptive"
            },
        },
        "image_support": {
            "max_image_size": 20971520,
            "supported_formats": ["jpeg", "png", "gif", "webp"],
            "max_images_per_request": 10
        }
    },
    {
        // =====================
        // == Claude Sonnet 5 ==
        // =====================
        "modelName":                     "Claude-Sonnet-5",
        "modelId":                       "us.anthropic.claude-sonnet-5",  // cross-region inference profile
        "vision":                        true,
        "messages_api":                  true,
        "temperature_unsupported":       true,
        "system_as_separate_field":      true,
        "display_role_names":            true,
        "max_tokens_param_name":         "max_tokens",
        "max_supported_response_tokens": 65536,
        "stop_sequences_param_name":     "stop_sequences",
        "response_chunk_element":        "delta.text",
        "response_nonchunk_element":     "content[0].text",
        "thinking_response_chunk_element": "delta.thinking",
        "thinking_response_nonchunk_element": "content[0].thinking",
        "special_request_schema": {
            "anthropic_version": "bedrock-2023-05-31",
            "anthropic_beta": ["output-128k-2025-02-19"],
        },
        "image_support": {
            "max_image_size": 20971520,
            "supported_formats": ["jpeg", "png", "gif", "webp"],
            "max_images_per_request": 10
        }
    },
    {
        // ==============================
        // == Claude Sonnet 5 Thinking ==
        // ==============================
        "modelName":                     "Claude-Sonnet-5-Thinking",
        "modelId":                       "us.anthropic.claude-sonnet-5",  // cross-region inference profile
        "vision":                        true,
        "messages_api":                  true,
        "temperature_unsupported":       true,
        "system_as_separate_field":      true,
        "display_role_names":            true,
        "max_tokens_param_name":         "max_tokens",
        "max_supported_response_tokens": 65536,
        "stop_sequences_param_name":     "stop_sequences",
        "response_chunk_element":        "delta.text",
        "response_nonchunk_element":     "content[0].text",
        "thinking_response_chunk_element": "delta.thinking",
        "thinking_response_nonchunk_element": "content[0].thinking",
        "special_request_schema": {
            "anthropic_version": "bedrock-2023-05-31",
            "anthropic_beta": ["output-128k-2025-02-19"],
            "thinking": {
                "type": "adaptive"
            },
        },
        "image_support": {
            "max_image_size": 20971520,
            "supported_formats": ["jpeg", "png", "gif", "webp"],
            "max_images_per_request": 10
        }
    },
    {
        // ======================
        // == Claude Haiku 5.5 ==
        // ======================
        "modelName":                     "Claude-Haiku-5-5",
        "modelId":                       "us.anthropic.claude-haiku-5-5",  // cross-region inference profile
        "vision":                        true,
        "messages_api":                  true,
        "temperature_unsupported":       true,
        "system_as_separate_field":      true,
        "display_role_names":            true,
        "max_tokens_param_name":         "max_tokens",
        "max_supported_response_tokens": 65536,
        "stop_sequences_param_name":     "stop_sequences",
        "response_chunk_element":        "delta.text",
        "response_nonchunk_element":     "content[0].text",
        "thinking_response_chunk_element": "delta.thinking",
        "thinking_response_nonchunk_element": "content[0].thinking",
        "special_request_schema": {
            "anthropic_version": "bedrock-2023-05-31",
            "anthropic_beta": ["output-128k-2025-02-19"],
        },
        "image_support": {
            "max_image_size": 20971520,
            "supported_formats": ["jpeg", "png", "gif", "webp"],
            "max_images_per_request": 10
        }
    },
    {
        // ===============================
        // == Claude Haiku 5.5 Thinking ==
        // ===============================
        "modelName":                     "Claude-Haiku-5-5-Thinking",
        "modelId":                       "us.anthropic.claude-haiku-5-5",  // cross-region inference profile
        "vision":                        true,
        "messages_api":                  true,
        "temperature_unsupported":       true,
        "system_as_separate_field":      true,
        "display_role_names":            true,
        "max_tokens_param_name":         "max_tokens",
        "max_supported_response_tokens": 65536,
        "stop_sequences_param_name":     "stop_sequences",
        "response_chunk_element":        "delta.text",
        "response_nonchunk_element":     "content[0].text",
        "thinking_response_chunk_element": "delta.thinking",
        "thinking_response_nonchunk_element": "content[0].thinking",
        "special_request_schema": {
            "anthropic_version": "bedrock-2023-05-31",
            "anthropic_beta": ["output-128k-2025-02-19"],
            "thinking": {
                "type": "adaptive"
            },
        },
        "image_support": {
            "max_image_size": 20971520,
            "supported_formats": ["jpeg", "png", "gif", "webp"],
            "max_images_per_request": 10
        }
    },
    {
        // =====================
        // == Claude Opus 4.7 ==
        // =====================
        "modelName":                     "Claude-Opus-4-7",
        // "modelId":                       "anthropic.claude-opus-4-7",  // single-region
        "modelId":                       "us.anthropic.claude-opus-4-7",  // cross-region inference profile
        "vision":                        true,
        "messages_api":                  true,
        "temperature_unsupported":       true,
        "system_as_separate_field":      true,
        "display_role_names":            true,
        "max_tokens_param_name":         "max_tokens",
        "max_supported_response_tokens": 131072,
        "stop_sequences_param_name":     "stop_sequences",
        "response_chunk_element":        "delta.text",
        "response_nonchunk_element":     "content[0].text",
        "thinking_response_chunk_element": "delta.thinking",
        "thinking_response_nonchunk_element": "content[0].thinking",
        "special_request_schema": {
            "anthropic_version": "bedrock-2023-05-31",
            "anthropic_beta": ["output-128k-2025-02-19"],
        },
        "image_support": {
            "max_image_size": 20971520, // 20MB
            "supported_formats": ["jpeg", "png", "gif", "webp"],
            "max_images_per_request": 10
        }
    },
    {
        // ==============================
        // == Claude Opus 4.7 Thinking ==
        // ==============================
        "modelName":                     "Claude-Opus-4-7-Thinking",
        // "modelId":                       "anthropic.claude-opus-4-7",  // single-region
        "modelId":                       "us.anthropic.claude-opus-4-7",  // cross-region inference profile
        "vision":                        true,
        "messages_api":                  true,
        "temperature_unsupported":       true,
        "system_as_separate_field":      true,
        "display_role_names":            true,
        "max_tokens_param_name":         "max_tokens",
        "max_supported_response_tokens": 131072,
        "stop_sequences_param_name":     "stop_sequences",
        "response_chunk_element":        "delta.text",
        "response_nonchunk_element":     "content[0].text",
        "thinking_response_chunk_element": "delta.thinking",
        "thinking_response_nonchunk_element": "content[0].thinking",
        "special_request_schema": {
            "anthropic_version": "bedrock-2023-05-31",
            "anthropic_beta": ["output-128k-2025-02-19"],
            "thinking": {
                "type": "adaptive"
            },
        },
        "image_support": {
            "max_image_size": 20971520, // 20MB
            "supported_formats": ["jpeg", "png", "gif", "webp"],
            "max_images_per_request": 10
        }
    },
    {
        // =====================
        // == Claude Opus 4.6 ==
        // =====================
        "modelName":                     "Claude-Opus-4-6",
        // "modelId":                       "anthropic.claude-opus-4-6-v1",  // single-region
        "modelId":                       "us.anthropic.claude-opus-4-6-v1",  // cross-region inference profile
        "vision":                        true,
        "messages_api":                  true,
        "system_as_separate_field":      true,
        "display_role_names":            true,
        "max_tokens_param_name":         "max_tokens",
        "max_supported_response_tokens": 131072,
        "stop_sequences_param_name":     "stop_sequences",
        "response_chunk_element":        "delta.text",
        "response_nonchunk_element":     "content[0].text",
        "thinking_response_chunk_element": "delta.thinking",
        "thinking_response_nonchunk_element": "content[0].thinking",
        "special_request_schema": {
            "anthropic_version": "bedrock-2023-05-31",
            "anthropic_beta": ["output-128k-2025-02-19"],
        },
        "image_support": {
            "max_image_size": 20971520, // 20MB
            "supported_formats": ["jpeg", "png", "gif", "webp"],
            "max_images_per_request": 10
        }
    },
    {
        // =======================
        // == Claude Sonnet 4.6 ==
        // =======================
        "modelName":                     "Claude-Sonnet-4-6",
        // "modelId":                       "anthropic.claude-sonnet-4-6",  // single-region
        "modelId":                       "us.anthropic.claude-sonnet-4-6",  // cross-region inference profile
        "vision":                        true,
        "messages_api":                  true,
        "system_as_separate_field":      true,
        "display_role_names":            true,
        "max_tokens_param_name":         "max_tokens",
        "max_supported_response_tokens": 65536,
        "stop_sequences_param_name":     "stop_sequences",
        "response_chunk_element":        "delta.text",
        "response_nonchunk_element":     "content[0].text",
        "thinking_response_chunk_element": "delta.thinking",
        "thinking_response_nonchunk_element": "content[0].thinking",
        "special_request_schema": {
            "anthropic_version": "bedrock-2023-05-31",
            "anthropic_beta": ["output-128k-2025-02-19"],
        },
        "image_support": {
            "max_image_size": 20971520, // 20MB
            "supported_formats": ["jpeg", "png", "gif", "webp"],
            "max_images_per_request": 10
        }
    },
    {
        // ======================
        // == Claude 4.5 Opus ==
        // ======================
        "modelName":                     "Claude-4-5-Opus",
        // "modelId":                       "anthropic.claude-opus-4-5-20251101-v1:0",  // single-region (us-east-1, us-east-2, us-west-1, us-west-2 only)
        "modelId":                       "global.anthropic.claude-opus-4-5-20251101-v1:0",  // cross-region inference profile
        "vision":                        true,
        "messages_api":                  true,
        "system_as_separate_field":      true,
        "display_role_names":            true,
        "max_tokens_param_name":         "max_tokens",
        "max_supported_response_tokens": 131072,
        "stop_sequences_param_name":     "stop_sequences",
        "response_chunk_element":        "delta.text",
        "response_nonchunk_element":     "content[0].text",
        "thinking_response_chunk_element": "delta.thinking",
        "thinking_response_nonchunk_element": "content[0].thinking",
        "special_request_schema": {
            "anthropic_version": "bedrock-2023-05-31",
            "anthropic_beta": ["output-128k-2025-02-19"],
        },
        "image_support": {
            "max_image_size": 20971520, // 20MB
            "supported_formats": ["jpeg", "png", "gif", "webp"],
            "max_images_per_request": 10
        }
    },
    {
        // ===============================
        // == Claude 4.5 Opus Thinking ==
        // ===============================
        "modelName":                     "Claude-4-5-Opus-Thinking",
        // "modelId":                       "anthropic.claude-opus-4-5-20251101-v1:0",  // single-region (us-east-1, us-east-2, us-west-1, us-west-2 only)
        "modelId":                       "global.anthropic.claude-opus-4-5-20251101-v1:0",  // cross-region inference profile
        "vision":                        true,
        "messages_api":                  true,
        "system_as_separate_field":      true,
        "display_role_names":            true,
        "max_tokens_param_name":         "max_tokens",
        "max_supported_response_tokens": 131072,
        "stop_sequences_param_name":     "stop_sequences",
        "response_chunk_element":        "delta.text",
        "response_nonchunk_element":     "content[0].text",
        "thinking_response_chunk_element": "delta.thinking",
        "thinking_response_nonchunk_element": "content[0].thinking",
        "special_request_schema": {
            "anthropic_version": "bedrock-2023-05-31",
            "anthropic_beta": ["output-128k-2025-02-19"],
            "thinking": {
                "type": "enabled",
                "budget_tokens": 16000
            },
        },
        "image_support": {
            "max_image_size": 20971520, // 20MB
            "supported_formats": ["jpeg", "png", "gif", "webp"],
            "max_images_per_request": 10
        }
    },
    {
        // ======================
        // == Claude 4.5 Haiku ==
        // ======================
        "modelName":                     "Claude-4-5-Haiku",
        // "modelId":                       "us.anthropic.claude-haiku-4-5-20251001-v1:0",
        "modelId":                       "global.anthropic.claude-haiku-4-5-20251001-v1:0",
        "vision":                        true,
        "messages_api":                  true,
        "system_as_separate_field":      true,
        "display_role_names":            true,
        "max_tokens_param_name":         "max_tokens",
        "max_supported_response_tokens": 64000,
        "stop_sequences_param_name":     "stop_sequences",
        "response_chunk_element":        "delta.text",
        "response_nonchunk_element":     "content[0].text",
        "thinking_response_chunk_element": "delta.thinking",
        "thinking_response_nonchunk_element": "content[0].thinking",
        "special_request_schema": {
            "anthropic_version": "bedrock-2023-05-31",
            "anthropic_beta": ["output-128k-2025-02-19"],
        },
        "image_support": {
            "max_image_size": 20971520, // 20MB
            "supported_formats": ["jpeg", "png", "gif", "webp"],
            "max_images_per_request": 10
        }
    },
    {
        // ===============================
        // == Claude 4.5 Haiku Thinking ==
        // ===============================
        "modelName":                     "Claude-4-5-Haiku-Thinking",
        // "modelId":                       "us.anthropic.claude-haiku-4-5-20251001-v1:0",
        "modelId":                       "global.anthropic.claude-haiku-4-5-20251001-v1:0",
        "vision":                        true,
        "messages_api":                  true,
        "system_as_separate_field":      true,
        "display_role_names":            true,
        "max_tokens_param_name":         "max_tokens",
        "max_supported_response_tokens": 64000,
        "stop_sequences_param_name":     "stop_sequences",
        "response_chunk_element":        "delta.text",
        "response_nonchunk_element":     "content[0].text",
        "thinking_response_chunk_element": "delta.thinking",
        "thinking_response_nonchunk_element": "content[0].thinking",
        "special_request_schema": {
            "anthropic_version": "bedrock-2023-05-31",
            "anthropic_beta": ["output-128k-2025-02-19"],
            "thinking": {
                "type": "enabled",
                "budget_tokens": 16000
            },
        },
        "image_support": {
            "max_image_size": 20971520, // 20MB
            "supported_formats": ["jpeg", "png", "gif", "webp"],
            "max_images_per_request": 10
        }
    },
    {
        // ===============
        // == Nova Pro ==
        // ===============
        "modelName":                     "Nova-Pro",
        "modelId":                       "us.amazon.nova-pro-v1:0",
        "vision":                        true,
        "messages_api":                  true,
        "system_as_separate_field":      true,
        "display_role_names":            true,
        "max_tokens_param_name":         "maxTokens",
        "max_supported_response_tokens": 5000,
        "stop_sequences_param_name":     "stopSequences",
        "response_chunk_element":        "contentBlockDelta.delta.text",
        "response_nonchunk_element":     "output.message.content[0].text",
        "special_request_schema": {
            "schemaVersion": "messages-v1"
        },
        "image_support": {
            "max_image_size": 5242880, // 5MB per image
            "supported_formats": ["jpeg", "png", "gif", "webp"],
            "max_images_per_request": 10
        }
    },
    {
        // ================
        // == Nova Lite ==
        // ================
        "modelName":                     "Nova-Lite",
        "modelId":                       "us.amazon.nova-lite-v1:0",
        "vision":                        true,
        "messages_api":                  true,
        "system_as_separate_field":      true,
        "display_role_names":            true,
        "max_tokens_param_name":         "maxTokens",
        "max_supported_response_tokens": 5000,
        "stop_sequences_param_name":     "stopSequences",
        "response_chunk_element":        "contentBlockDelta.delta.text",
        "response_nonchunk_element":     "output.message.content[0].text",
        "special_request_schema": {
            "schemaVersion": "messages-v1"
        },
        "image_support": {
            "max_image_size": 5242880, // 5MB per image
            "supported_formats": ["jpeg", "png", "gif", "webp"],
            "max_images_per_request": 10
        }
    },
    {
        // ==================
        // == Nova 2 Lite ==
        // ==================
        "modelName":                     "Nova-2-Lite",
        "modelId":                       "us.amazon.nova-2-lite-v1:0",
        "vision":                        true,
        "messages_api":                  true,
        "system_as_separate_field":      true,
        "display_role_names":            true,
        "max_tokens_param_name":         "maxTokens",
        "max_supported_response_tokens": 5000,
        "stop_sequences_param_name":     "stopSequences",
        "response_chunk_element":        "contentBlockDelta.delta.text",
        "response_nonchunk_element":     "output.message.content[0].text",
        "special_request_schema": {
            "schemaVersion": "messages-v1"
        },
        "image_support": {
            "max_image_size": 5242880,
            "supported_formats": ["jpeg", "png", "gif", "webp"],
            "max_images_per_request": 10
        }
    },
    {
        // =================
        // == Nova Micro ==
        // =================
        "modelName":                     "Nova-Micro",
        "modelId":                       "us.amazon.nova-micro-v1:0",
        "vision":                        false,
        "messages_api":                  true,
        "system_as_separate_field":      true,
        "display_role_names":            true,
        "max_tokens_param_name":         "maxTokens",
        "max_supported_response_tokens": 5000,
        "stop_sequences_param_name":     "stopSequences",
        "response_chunk_element":        "contentBlockDelta.delta.text",
        "response_nonchunk_element":     "output.message.content[0].text",
        "special_request_schema": {
            "schemaVersion": "messages-v1",
            "inferenceConfig": {}
        }
    },
    {
        // ====================
        // == GPT-OSS-120B ==
        // ====================
        "modelName":                     "GPT-OSS-120B",
        "modelId":                       "openai.gpt-oss-120b-1:0",
        // "modelId":                       "us.openai.gpt-oss-120b-1:0",
        "vision":                        false,
        "messages_api":                  true,
        "system_as_separate_field":      false,
        "display_role_names":            true,
        "max_tokens_param_name":         "max_completion_tokens",
        "max_supported_response_tokens": 5000,
        "stop_sequences_param_name":     "stop",
        "response_chunk_element":        "choices[0].delta.content",
        "response_nonchunk_element":     "choices[0].message.content",
        "streaming_supported":           false,
        "special_request_schema": {}
    },
    {
        // ===================
        // == GPT-OSS-20B ==
        // ===================
        "modelName":                     "GPT-OSS-20B",
        "modelId":                       "openai.gpt-oss-20b-1:0",
        // "modelId":                       "us.openai.gpt-oss-20b-1:0",
        "vision":                        false,
        "messages_api":                  true,
        "system_as_separate_field":      false,
        "display_role_names":            true,
        "max_tokens_param_name":         "max_completion_tokens",
        "max_supported_response_tokens": 5000,
        "stop_sequences_param_name":     "stop",
        "response_chunk_element":        "choices[0].delta.content",
        "response_nonchunk_element":     "choices[0].message.content",
        "streaming_supported":           false,
        "special_request_schema": {}
    },
    {
        // ==============================
        // == GPT-OSS-120B-Thinking ==
        // ==============================
        "modelName":                     "GPT-OSS-120B-Thinking",
        "modelId":                       "openai.gpt-oss-120b-1:0",
        // "modelId":                       "us.openai.gpt-oss-120b-1:0",
        "vision":                        false,
        "messages_api":                  true,
        "system_as_separate_field":      false,
        "display_role_names":            true,
        "max_tokens_param_name":         "max_completion_tokens",
        "max_supported_response_tokens": 5000,
        "stop_sequences_param_name":     "stop",
        "response_chunk_element":        "choices[0].delta.content",
        "response_nonchunk_element":     "choices[0].message.content",
        "streaming_supported":           false,
        "preserve_reasoning":            true,
        "special_request_schema": {}
    },
    {
        // =============================
        // == GPT-OSS-20B-Thinking ==
        // =============================
        "modelName":                     "GPT-OSS-20B-Thinking",
        "modelId":                       "openai.gpt-oss-20b-1:0",
        // "modelId":                       "us.openai.gpt-oss-20b-1:0",
        "vision":                        false,
        "messages_api":                  true,
        "system_as_separate_field":      false,
        "display_role_names":            true,
        "max_tokens_param_name":         "max_completion_tokens",
        "max_supported_response_tokens": 5000,
        "stop_sequences_param_name":     "stop",
        "response_chunk_element":        "choices[0].delta.content",
        "response_nonchunk_element":     "choices[0].message.content",
        "streaming_supported":           false,
        "preserve_reasoning":            true,
        "special_request_schema": {}
    },
    {
        // =====================
        // == Mistral Large 3 ==
        // =====================
        "modelName":                     "Mistral-Large-3",
        "modelId":                       "mistral.mistral-large-3-675b-instruct",
        "vision":                        true,
        "messages_api":                  true,
        "system_as_separate_field":      false,
        "display_role_names":            true,
        "skip_empty_assistant_message":  true,
        "max_tokens_param_name":         "max_tokens",
        "max_supported_response_tokens": 32768,
        "stop_sequences_param_name":     "stop",
        "response_chunk_element":        "choices[0].delta.content",
        "response_nonchunk_element":     "choices[0].message.content",
        "special_request_schema": {},
        "image_support": {
            "max_image_size": 20971520,
            "supported_formats": ["jpeg", "png", "gif", "webp"],
            "max_images_per_request": 10
        }
    },
    {
        // ==========================
        // == Mistral-Pixtral-Large ==
        // ==========================
        "modelName":                     "Mistral-Pixtral-Large",
        // "modelId":                    "mistral.pixtral-large-2502-v1:0",  // single-region
        "modelId":                       "us.mistral.pixtral-large-2502-v1:0",  // cross-region inference profile
        "vision":                        true,
        "messages_api":                  true,
        "system_as_separate_field":      false,
        "display_role_names":            true,
        "skip_empty_assistant_message":  true,
        "max_tokens_param_name":         "max_tokens",
        "max_supported_response_tokens": 32768,
        "stop_sequences_param_name":     "stop",
        "response_chunk_element":        "choices[0].delta.content",
        "response_nonchunk_element":     "choices[0].message.content",
        "special_request_schema": {},
        "image_support": {
            "max_image_size": 20971520,
            "supported_formats": ["jpeg", "png", "gif", "webp"],
            "max_images_per_request": 10
        }
    },
    {
        // ====================
        // == Ministral 3 3b ==
        // ====================
        "modelName":                     "Ministral-3-3b",
        "modelId":                       "mistral.ministral-3-3b-instruct",
        "vision":                        true,
        "messages_api":                  true,
        "system_as_separate_field":      false,
        "display_role_names":            true,
        "skip_empty_assistant_message":  true,
        "max_tokens_param_name":         "max_tokens",
        "max_supported_response_tokens": 8192,
        "stop_sequences_param_name":     "stop",
        "response_chunk_element":        "choices[0].delta.content",
        "response_nonchunk_element":     "choices[0].message.content",
        "special_request_schema": {},
        "image_support": {
            "max_image_size": 20971520,
            "supported_formats": ["jpeg", "png", "gif", "webp"],
            "max_images_per_request": 10
        }
    },
    {
        // ====================
        // == Ministral 3 8b ==
        // ====================
        "modelName":                     "Ministral-3-8b",
        "modelId":                       "mistral.ministral-3-8b-instruct",
        "vision":                        true,
        "messages_api":                  true,
        "system_as_separate_field":      false,
        "display_role_names":            true,
        "skip_empty_assistant_message":  true,
        "max_tokens_param_name":         "max_tokens",
        "max_supported_response_tokens": 8192,
        "stop_sequences_param_name":     "stop",
        "response_chunk_element":        "choices[0].delta.content",
        "response_nonchunk_element":     "choices[0].message.content",
        "special_request_schema": {},
        "image_support": {
            "max_image_size": 20971520,
            "supported_formats": ["jpeg", "png", "gif", "webp"],
            "max_images_per_request": 10
        }
    },
    {
        // =====================
        // == Ministral 3 14b ==
        // =====================
        "modelName":                     "Ministral-3-14b",
        "modelId":                       "mistral.ministral-3-14b-instruct",
        "vision":                        true,
        "messages_api":                  true,
        "system_as_separate_field":      false,
        "display_role_names":            true,
        "skip_empty_assistant_message":  true,
        "max_tokens_param_name":         "max_tokens",
        "max_supported_response_tokens": 16384,
        "stop_sequences_param_name":     "stop",
        "response_chunk_element":        "choices[0].delta.content",
        "response_nonchunk_element":     "choices[0].message.content",
        "special_request_schema": {},
        "image_support": {
            "max_image_size": 20971520,
            "supported_formats": ["jpeg", "png", "gif", "webp"],
            "max_images_per_request": 10
        }
    },
    {
        // ==========================
        // == Magistral Small 2509 ==
        // ==========================
        "modelName":                     "Magistral-Small-2509",
        "modelId":                       "mistral.magistral-small-2509",
        "vision":                        true,
        "messages_api":                  true,
        "converse_api_only":             true,
        "system_as_separate_field":      false,
        "display_role_names":            true,
        "skip_empty_assistant_message":  true,
        "max_tokens_param_name":         "max_tokens",
        "max_supported_response_tokens": 8192,
        "stop_sequences_param_name":     "stop",
        "response_chunk_element":        "choices[0].delta.content",
        "response_nonchunk_element":     "choices[0].message.content",
        "special_request_schema": {},
        "image_support": {
            "max_image_size": 20971520,
            "supported_formats": ["jpeg", "png", "gif", "webp"],
            "max_images_per_request": 10
        }
    },
    {
        // ================
        // == Qwen3-32B ==
        // ================
        "modelName":                     "Qwen3-32B",
        "modelId":                       "qwen.qwen3-32b-v1:0",
        "vision":                        false,
        "messages_api":                  true,
        "system_as_separate_field":      false,
        "display_role_names":            true,
        "max_tokens_param_name":         "max_tokens",
        "max_supported_response_tokens": 32768,
        "stop_sequences_param_name":     "stop",
        "response_chunk_element":        "choices[0].delta.content",
        "response_nonchunk_element":     "choices[0].message.content",
        "special_request_schema": {}
    },
    {
        // =========================
        // == Qwen3-Coder-30B-A3B ==
        // =========================
        "modelName":                     "Qwen3-Coder-30B-A3B",
        "modelId":                       "qwen.qwen3-coder-30b-a3b-v1:0",
        "vision":                        false,
        "messages_api":                  true,
        "system_as_separate_field":      false,
        "display_role_names":            true,
        "max_tokens_param_name":         "max_tokens",
        "max_supported_response_tokens": 32768,
        "stop_sequences_param_name":     "stop",
        "response_chunk_element":        "choices[0].delta.content",
        "response_nonchunk_element":     "choices[0].message.content",
        "special_request_schema": {}
    },
    {
        // ==========================
        // == Qwen3-235B-A22B-2507 ==
        // ==========================
        "modelName":                     "Qwen3-235B-A22B-2507",
        "modelId":                       "qwen.qwen3-235b-a22b-2507-v1:0",
        "vision":                        false,
        "messages_api":                  true,
        "system_as_separate_field":      false,
        "display_role_names":            true,
        "max_tokens_param_name":         "max_tokens",
        "max_supported_response_tokens": 32768,
        "stop_sequences_param_name":     "stop",
        "response_chunk_element":        "choices[0].delta.content",
        "response_nonchunk_element":     "choices[0].message.content",
        "special_request_schema": {}
    },
    {
        // ===========================
        // == Qwen3-Coder-480B-A35B ==
        // ===========================
        "modelName":                     "Qwen3-Coder-480B-A35B",
        "modelId":                       "qwen.qwen3-coder-480b-a35b-v1:0",
        "vision":                        false,
        "messages_api":                  true,
        "system_as_separate_field":      false,
        "display_role_names":            true,
        "max_tokens_param_name":         "max_tokens",
        "max_supported_response_tokens": 32768,
        "stop_sequences_param_name":     "stop",
        "response_chunk_element":        "choices[0].delta.content",
        "response_nonchunk_element":     "choices[0].message.content",
        "special_request_schema": {}
    },
    {
        // =========================
        // == Qwen3-Next-80B-A3B ==
        // =========================
        "modelName":                     "Qwen3-Next-80B-A3B",
        "modelId":                       "qwen.qwen3-next-80b-a3b",
        "vision":                        false,
        "messages_api":                  true,
        "system_as_separate_field":      false,
        "display_role_names":            true,
        "max_tokens_param_name":         "max_tokens",
        "max_supported_response_tokens": 32768,
        "stop_sequences_param_name":     "stop",
        "response_chunk_element":        "choices[0].delta.content",
        "response_nonchunk_element":     "choices[0].message.content",
        "special_request_schema": {}
    },
    {
        // ========================
        // == Qwen3-VL-235B-A22B ==
        // ========================
        "modelName":                     "Qwen3-VL-235B-A22B",
        "modelId":                       "qwen.qwen3-vl-235b-a22b",
        "vision":                        true,
        "messages_api":                  true,
        "system_as_separate_field":      false,
        "display_role_names":            true,
        "max_tokens_param_name":         "max_tokens",
        "max_supported_response_tokens": 32768,
        "stop_sequences_param_name":     "stop",
        "response_chunk_element":        "choices[0].delta.content",
        "response_nonchunk_element":     "choices[0].message.content",
        "special_request_schema": {},
        "image_support": {
            "max_image_size": 20971520,
            "supported_formats": ["jpeg", "png", "gif", "webp"],
            "max_images_per_request": 10
        }
    },
    {
        // ====================
        // == DeepSeek-V3.1 ==
        // ====================
        "modelName":                     "DeepSeek-V3.1",
        "modelId":                       "deepseek.v3-v1:0",
        "vision":                        false,
        "messages_api":                  true,
        "converse_api_only":             true,
        "system_as_separate_field":      false,
        "display_role_names":            true,
        "max_tokens_param_name":         "max_tokens",
        "max_supported_response_tokens": 8192,
        "stop_sequences_param_name":     "stop",
        "response_chunk_element":        "choices[0].delta.content",
        "response_nonchunk_element":     "choices[0].message.content",
        "special_request_schema": {}
    },
    {
        // ====================
        // == DeepSeek-V3.2 ==
        // ====================
        "modelName":                     "DeepSeek-V3.2",
        "modelId":                       "deepseek.v3.2",
        "vision":                        false,
        "messages_api":                  true,
        "system_as_separate_field":      false,
        "display_role_names":            true,
        "max_tokens_param_name":         "max_tokens",
        "max_supported_response_tokens": 8192,
        "stop_sequences_param_name":     "stop",
        "response_chunk_element":        "choices[0].delta.content",
        "response_nonchunk_element":     "choices[0].message.content",
        "special_request_schema": {}
    },
    {
        // ========================================
        // == Google Gemma Models ==
        // ========================================
        // == Gemma-3-4b ==
        // ================
        "modelName":                     "Gemma-3-4b",
        "modelId":                       "google.gemma-3-4b-it",
        "vision":                        true,
        "messages_api":                  true,
        "system_as_separate_field":      false,
        "display_role_names":            true,
        "max_tokens_param_name":         "max_tokens",
        "max_supported_response_tokens": 8192,
        "stop_sequences_param_name":     "stop",
        "response_chunk_element":        "choices[0].delta.content",
        "response_nonchunk_element":     "choices[0].message.content",
        "special_request_schema": {},
        "image_support": {
            "max_image_size": 20971520,
            "supported_formats": ["jpeg", "png", "gif", "webp"],
            "max_images_per_request": 10
        }
    },
    {
        // =================
        // == Gemma-3-12b ==
        // =================
        "modelName":                     "Gemma-3-12b",
        "modelId":                       "google.gemma-3-12b-it",
        "vision":                        true,
        "messages_api":                  true,
        "system_as_separate_field":      false,
        "display_role_names":            true,
        "max_tokens_param_name":         "max_tokens",
        "max_supported_response_tokens": 8192,
        "stop_sequences_param_name":     "stop",
        "response_chunk_element":        "choices[0].delta.content",
        "response_nonchunk_element":     "choices[0].message.content",
        "special_request_schema": {},
        "image_support": {
            "max_image_size": 20971520,
            "supported_formats": ["jpeg", "png", "gif", "webp"],
            "max_images_per_request": 10
        }
    },
    {
        // =================
        // == Gemma-3-27b ==
        // =================
        "modelName":                     "Gemma-3-27b",
        "modelId":                       "google.gemma-3-27b-it",
        "vision":                        true,
        "messages_api":                  true,
        "system_as_separate_field":      false,
        "display_role_names":            true,
        "max_tokens_param_name":         "max_tokens",
        "max_supported_response_tokens": 8192,
        "stop_sequences_param_name":     "stop",
        "response_chunk_element":        "choices[0].delta.content",
        "response_nonchunk_element":     "choices[0].message.content",
        "special_request_schema": {},
        "image_support": {
            "max_image_size": 20971520,
            "supported_formats": ["jpeg", "png", "gif", "webp"],
            "max_images_per_request": 10
        }
    },
    {
        // ========================================
        // == Moonshot AI Kimi Models ==
        // ========================================
        // == Kimi-K2 ==
        // =============
        "modelName":                     "Kimi-K2",
        "modelId":                       "moonshot.kimi-k2-thinking",
        "vision":                        false,
        "messages_api":                  true,
        "system_as_separate_field":      false,
        "display_role_names":            true,
        "max_tokens_param_name":         "max_tokens",
        "max_supported_response_tokens": 32768,
        "stop_sequences_param_name":     "stop",
        "response_chunk_element":        "choices[0].delta.content",
        "response_nonchunk_element":     "choices[0].message.content",
        "special_request_schema": {}
    },
    {
        // ====================
        // == Kimi-K2-Thinking ==
        // ====================
        "modelName":                     "Kimi-K2-Thinking",
        "modelId":                       "moonshot.kimi-k2-thinking",
        "vision":                        false,
        "messages_api":                  true,
        "system_as_separate_field":      false,
        "display_role_names":            true,
        "max_tokens_param_name":         "max_tokens",
        "max_supported_response_tokens": 32768,
        "stop_sequences_param_name":     "stop",
        "response_chunk_element":        "choices[0].delta.content",
        "response_nonchunk_element":     "choices[0].message.content",
        "preserve_reasoning":            true,
        "special_request_schema": {}
    },
    {
        // =============
        // == Kimi-K2.5 ==
        // =============
        "modelName":                     "Kimi-K2.5",
        "modelId":                       "moonshotai.kimi-k2.5",
        "vision":                        true,
        "messages_api":                  true,
        "system_as_separate_field":      false,
        "display_role_names":            true,
        "max_tokens_param_name":         "max_tokens",
        "max_supported_response_tokens": 32768,
        "stop_sequences_param_name":     "stop",
        "response_chunk_element":        "choices[0].delta.content",
        "response_nonchunk_element":     "choices[0].message.content",
        "special_request_schema": {},
        "image_support": {
            "max_image_size": 20971520,
            "supported_formats": ["jpeg", "png", "gif", "webp"],
            "max_images_per_request": 10
        }
    },
    {
        // ====================
        // == Kimi-K2.5-Thinking ==
        // ====================
        "modelName":                     "Kimi-K2.5-Thinking",
        "modelId":                       "moonshotai.kimi-k2.5",
        "vision":                        true,
        "messages_api":                  true,
        "system_as_separate_field":      false,
        "display_role_names":            true,
        "max_tokens_param_name":         "max_tokens",
        "max_supported_response_tokens": 32768,
        "stop_sequences_param_name":     "stop",
        "response_chunk_element":        "choices[0].delta.content",
        "response_nonchunk_element":     "choices[0].message.content",
        "preserve_reasoning":            true,
        "special_request_schema": {},
        "image_support": {
            "max_image_size": 20971520,
            "supported_formats": ["jpeg", "png", "gif", "webp"],
            "max_images_per_request": 10
        }
    },
    {
        // ========================================
        // == MiniMax Models ==
        // ========================================
        // == MiniMax-M2 ==
        // ================
        "modelName":                     "MiniMax-M2",
        "modelId":                       "minimax.minimax-m2",
        "vision":                        false,
        "messages_api":                  true,
        "system_as_separate_field":      false,
        "display_role_names":            true,
        "max_tokens_param_name":         "max_tokens",
        "max_supported_response_tokens": 32768,
        "stop_sequences_param_name":     "stop",
        "response_chunk_element":        "choices[0].delta.content",
        "response_nonchunk_element":     "choices[0].message.content",
        "special_request_schema": {}
    },
    {
        // ================
        // == MiniMax-M2.1 ==
        // ================
        "modelName":                     "MiniMax-M2.1",
        "modelId":                       "minimax.minimax-m2.1",
        "vision":                        false,
        "messages_api":                  true,
        "system_as_separate_field":      false,
        "display_role_names":            true,
        "max_tokens_param_name":         "max_tokens",
        "max_supported_response_tokens": 32768,
        "stop_sequences_param_name":     "stop",
        "response_chunk_element":        "choices[0].delta.content",
        "response_nonchunk_element":     "choices[0].message.content",
        "special_request_schema": {}
    },
    {
        // ================
        // == MiniMax-M2.5 ==
        // ================
        "modelName":                     "MiniMax-M2.5",
        "modelId":                       "minimax.minimax-m2.5",
        "vision":                        false,
        "messages_api":                  true,
        "system_as_separate_field":      false,
        "display_role_names":            true,
        "max_tokens_param_name":         "max_tokens",
        "max_supported_response_tokens": 32768,
        "stop_sequences_param_name":     "stop",
        "response_chunk_element":        "choices[0].delta.content",
        "response_nonchunk_element":     "choices[0].message.content",
        "special_request_schema": {}
    },
    {
        // ========================================
        // == NVIDIA Nemotron Models ==
        // ========================================
        // == Nemotron-Super-3-120B ==
        // ===========================
        "modelName":                     "Nemotron-Super-3-120B",
        "modelId":                       "nvidia.nemotron-super-3-120b",
        "vision":                        false,
        "messages_api":                  true,
        "system_as_separate_field":      false,
        "display_role_names":            true,
        "max_tokens_param_name":         "max_tokens",
        "max_supported_response_tokens": 32768,
        "stop_sequences_param_name":     "stop",
        "response_chunk_element":        "choices[0].delta.content",
        "response_nonchunk_element":     "choices[0].message.content",
        "special_request_schema": {}
    },
    {
        // ==========================
        // == Nemotron-Nano-12B-v2 ==
        // ==========================
        "modelName":                     "Nemotron-Nano-12B-v2",
        "modelId":                       "nvidia.nemotron-nano-12b-v2",
        "vision":                        true,
        "messages_api":                  true,
        "system_as_separate_field":      false,
        "display_role_names":            true,
        "max_tokens_param_name":         "max_tokens",
        "max_supported_response_tokens": 8192,
        "stop_sequences_param_name":     "stop",
        "response_chunk_element":        "choices[0].delta.content",
        "response_nonchunk_element":     "choices[0].message.content",
        "special_request_schema": {},
        "image_support": {
            "max_image_size": 5242880,
            "supported_formats": ["jpeg", "png", "gif", "webp"],
            "max_images_per_request": 10
        }
    },
    {
        // =========================
        // == Nemotron-Nano-9B-v2 ==
        // =========================
        "modelName":                     "Nemotron-Nano-9B-v2",
        "modelId":                       "nvidia.nemotron-nano-9b-v2",
        "vision":                        false,
        "messages_api":                  true,
        "system_as_separate_field":      false,
        "display_role_names":            true,
        "max_tokens_param_name":         "max_tokens",
        "max_supported_response_tokens": 8192,
        "stop_sequences_param_name":     "stop",
        "response_chunk_element":        "choices[0].delta.content",
        "response_nonchunk_element":     "choices[0].message.content",
        "special_request_schema": {}
    },
    {
        // =========================
        // == Nemotron-Nano-3-30B ==
        // =========================
        "modelName":                     "Nemotron-Nano-3-30B",
        "modelId":                       "nvidia.nemotron-nano-3-30b",
        "vision":                        false,
        "messages_api":                  true,
        "system_as_separate_field":      false,
        "display_role_names":            true,
        "max_tokens_param_name":         "max_tokens",
        "max_supported_response_tokens": 8192,
        "stop_sequences_param_name":     "stop",
        "response_chunk_element":        "choices[0].delta.content",
        "response_nonchunk_element":     "choices[0].message.content",
        "special_request_schema": {}
    },
    {
        // ========================================
        // == Z.AI GLM Models ==
        // ========================================
        // == GLM-4.7 ==
        // =============
        "modelName":                     "GLM-4.7",
        "modelId":                       "zai.glm-4.7",
        "vision":                        false,
        "messages_api":                  true,
        "system_as_separate_field":      false,
        "display_role_names":            true,
        "max_tokens_param_name":         "max_tokens",
        "max_supported_response_tokens": 4096,
        "stop_sequences_param_name":     "stop",
        "response_chunk_element":        "choices[0].delta.content",
        "response_nonchunk_element":     "choices[0].message.content",
        "special_request_schema": {}
    },
    {
        // =================
        // == GLM-4.7-Flash ==
        // =================
        "modelName":                     "GLM-4.7-Flash",
        "modelId":                       "zai.glm-4.7-flash",
        "vision":                        false,
        "messages_api":                  true,
        "system_as_separate_field":      false,
        "display_role_names":            true,
        "max_tokens_param_name":         "max_tokens",
        "max_supported_response_tokens": 4096,
        "stop_sequences_param_name":     "stop",
        "response_chunk_element":        "choices[0].delta.content",
        "response_nonchunk_element":     "choices[0].message.content",
        "special_request_schema": {}
    },
    {
        // ===========
        // == GLM-5 ==
        // ===========
        "modelName":                     "GLM-5",
        "modelId":                       "zai.glm-5",
        "vision":                        false,
        "messages_api":                  true,
        "system_as_separate_field":      false,
        "display_role_names":            true,
        "max_tokens_param_name":         "max_tokens",
        "max_supported_response_tokens": 131072,
        "stop_sequences_param_name":     "stop",
        "response_chunk_element":        "choices[0].delta.content",
        "response_nonchunk_element":     "choices[0].message.content",
        "special_request_schema": {}
    },
    {
        // =======================
        // == Palmyra-Vision-7B ==
        // =======================
        "modelName":                     "Palmyra-Vision-7B",
        "modelId":                       "writer.palmyra-vision-7b",
        "vision":                        true,
        "messages_api":                  true,
        "system_as_separate_field":      false,
        "display_role_names":            true,
        "max_tokens_param_name":         "max_tokens",
        "max_supported_response_tokens": 4096,
        "stop_sequences_param_name":     "stop",
        "response_chunk_element":        "choices[0].delta.content",
        "response_nonchunk_element":     "choices[0].message.content",
        "special_request_schema": {},
        "image_support": {
            "max_image_size": 5242880,
            "supported_formats": ["jpeg", "png", "gif", "webp"],
            "max_images_per_request": 10
        }
    },
    {
        // =============
        // == GPT-5.4 ==
        // =============
        "modelName":                     "GPT-5.4",
        "modelId":                       "us.openai.gpt-5.4",
        "vision":                        true,
        "messages_api":                  true,
        "converse_api_only":             true,
        "temperature_unsupported":       true,
        "system_as_separate_field":      false,
        "display_role_names":            true,
        "max_tokens_param_name":         "max_tokens",
        "max_supported_response_tokens": 32768,
        "stop_sequences_param_name":     "stop",
        "response_chunk_element":        "choices[0].delta.content",
        "response_nonchunk_element":     "choices[0].message.content",
        "special_request_schema": {},
        "image_support": {
            "max_image_size": 5242880,
            "supported_formats": ["jpeg", "png", "gif", "webp"],
            "max_images_per_request": 10
        }
    },
    {
        // =============
        // == GPT-5.5 ==
        // =============
        "modelName":                     "GPT-5.5",
        "modelId":                       "us.openai.gpt-5.5",
        "vision":                        true,
        "messages_api":                  true,
        "converse_api_only":             true,
        "temperature_unsupported":       true,
        "system_as_separate_field":      false,
        "display_role_names":            true,
        "max_tokens_param_name":         "max_tokens",
        "max_supported_response_tokens": 32768,
        "stop_sequences_param_name":     "stop",
        "response_chunk_element":        "choices[0].delta.content",
        "response_nonchunk_element":     "choices[0].message.content",
        "special_request_schema": {},
        "image_support": {
            "max_image_size": 5242880,
            "supported_formats": ["jpeg", "png", "gif", "webp"],
            "max_images_per_request": 10
        }
    },
    {
        // ==================
        // == GPT-5.6-Luna ==
        // ==================
        "modelName":                     "GPT-5.6-Luna",
        "modelId":                       "us.openai.gpt-5.6-luna",
        "vision":                        true,
        "messages_api":                  true,
        "converse_api_only":             true,
        "temperature_unsupported":       true,
        "system_as_separate_field":      false,
        "display_role_names":            true,
        "max_tokens_param_name":         "max_tokens",
        "max_supported_response_tokens": 32768,
        "stop_sequences_param_name":     "stop",
        "response_chunk_element":        "choices[0].delta.content",
        "response_nonchunk_element":     "choices[0].message.content",
        "special_request_schema": {},
        "image_support": {
            "max_image_size": 5242880,
            "supported_formats": ["jpeg", "png", "gif", "webp"],
            "max_images_per_request": 10
        }
    },
    {
        // =================
        // == GPT-5.6-Sol ==
        // =================
        "modelName":                     "GPT-5.6-Sol",
        "modelId":                       "us.openai.gpt-5.6-sol",
        "vision":                        true,
        "messages_api":                  true,
        "converse_api_only":             true,
        "temperature_unsupported":       true,
        "system_as_separate_field":      false,
        "display_role_names":            true,
        "max_tokens_param_name":         "max_tokens",
        "max_supported_response_tokens": 32768,
        "stop_sequences_param_name":     "stop",
        "response_chunk_element":        "choices[0].delta.content",
        "response_nonchunk_element":     "choices[0].message.content",
        "special_request_schema": {},
        "image_support": {
            "max_image_size": 5242880,
            "supported_formats": ["jpeg", "png", "gif", "webp"],
            "max_images_per_request": 10
        }
    },
    {
        // ===================
        // == GPT-5.6-Terra ==
        // ===================
        "modelName":                     "GPT-5.6-Terra",
        "modelId":                       "us.openai.gpt-5.6-terra",
        "vision":                        true,
        "messages_api":                  true,
        "converse_api_only":             true,
        "temperature_unsupported":       true,
        "system_as_separate_field":      false,
        "display_role_names":            true,
        "max_tokens_param_name":         "max_tokens",
        "max_supported_response_tokens": 32768,
        "stop_sequences_param_name":     "stop",
        "response_chunk_element":        "choices[0].delta.content",
        "response_nonchunk_element":     "choices[0].message.content",
        "special_request_schema": {},
        "image_support": {
            "max_image_size": 5242880,
            "supported_formats": ["jpeg", "png", "gif", "webp"],
            "max_images_per_request": 10
        }
    },
    {
        // =================
        // == GPT-6-Astra ==
        // =================
        "modelName":                     "GPT-6-Astra",
        "modelId":                       "us.openai.gpt-6-astra",
        "vision":                        true,
        "messages_api":                  true,
        "converse_api_only":             true,
        "temperature_unsupported":       true,
        "system_as_separate_field":      false,
        "display_role_names":            true,
        "max_tokens_param_name":         "max_tokens",
        "max_supported_response_tokens": 32768,
        "stop_sequences_param_name":     "stop",
        "response_chunk_element":        "choices[0].delta.content",
        "response_nonchunk_element":     "choices[0].message.content",
        "special_request_schema": {},
        "image_support": {
            "max_image_size": 5242880,
            "supported_formats": ["jpeg", "png", "gif", "webp"],
            "max_images_per_request": 10
        }
    },
    {
        // ================
        // == GPT-6-Luna ==
        // ================
        "modelName":                     "GPT-6-Luna",
        "modelId":                       "us.openai.gpt-6-luna",
        "vision":                        true,
        "messages_api":                  true,
        "converse_api_only":             true,
        "temperature_unsupported":       true,
        "system_as_separate_field":      false,
        "display_role_names":            true,
        "max_tokens_param_name":         "max_tokens",
        "max_supported_response_tokens": 32768,
        "stop_sequences_param_name":     "stop",
        "response_chunk_element":        "choices[0].delta.content",
        "response_nonchunk_element":     "choices[0].message.content",
        "special_request_schema": {},
        "image_support": {
            "max_image_size": 5242880,
            "supported_formats": ["jpeg", "png", "gif", "webp"],
            "max_images_per_request": 10
        }
    },
    {
        // ===============
        // == GPT-6-Sol ==
        // ===============
        "modelName":                     "GPT-6-Sol",
        "modelId":                       "us.openai.gpt-6-sol",
        "vision":                        true,
        "messages_api":                  true,
        "converse_api_only":             true,
        "temperature_unsupported":       true,
        "system_as_separate_field":      false,
        "display_role_names":            true,
        "max_tokens_param_name":         "max_tokens",
        "max_supported_response_tokens": 32768,
        "stop_sequences_param_name":     "stop",
        "response_chunk_element":        "choices[0].delta.content",
        "response_nonchunk_element":     "choices[0].message.content",
        "special_request_schema": {},
        "image_support": {
            "max_image_size": 5242880,
            "supported_formats": ["jpeg", "png", "gif", "webp"],
            "max_images_per_request": 10
        }
    },
    {
        // =================
        // == GPT-6.1-Sol ==
        // =================
        "modelName":                     "GPT-6.1-Sol",
        "modelId":                       "us.openai.gpt-6.1-sol",
        "vision":                        true,
        "messages_api":                  true,
        "converse_api_only":             true,
        "temperature_unsupported":       true,
        "system_as_separate_field":      false,
        "display_role_names":            true,
        "max_tokens_param_name":         "max_tokens",
        "max_supported_response_tokens": 32768,
        "stop_sequences_param_name":     "stop",
        "response_chunk_element":        "choices[0].delta.content",
        "response_nonchunk_element":     "choices[0].message.content",
        "special_request_schema": {},
        "image_support": {
            "max_image_size": 5242880,
            "supported_formats": ["jpeg", "png", "gif", "webp"],
            "max_images_per_request": 10
        }
    },
    {
        // ===================
        // == GPT-6.1-Terra ==
        // ===================
        "modelName":                     "GPT-6.1-Terra",
        "modelId":                       "us.openai.gpt-6.1-terra",
        "vision":                        true,
        "messages_api":                  true,
        "converse_api_only":             true,
        "temperature_unsupported":       true,
        "system_as_separate_field":      false,
        "display_role_names":            true,
        "max_tokens_param_name":         "max_tokens",
        "max_supported_response_tokens": 32768,
        "stop_sequences_param_name":     "stop",
        "response_chunk_element":        "choices[0].delta.content",
        "response_nonchunk_element":     "choices[0].message.content",
        "special_request_schema": {},
        "image_support": {
            "max_image_size": 5242880,
            "supported_formats": ["jpeg", "png", "gif", "webp"],
            "max_images_per_request": 10
        }
    },
    {
        // ===================
        // == GPT-6.2-Astra ==
        // ===================
        "modelName":                     "GPT-6.2-Astra",
        "modelId":                       "us.openai.gpt-6.2-astra",
        "vision":                        true,
        "messages_api":                  true,
        "converse_api_only":             true,
        "temperature_unsupported":       true,
        "system_as_separate_field":      false,
        "display_role_names":            true,
        "max_tokens_param_name":         "max_tokens",
        "max_supported_response_tokens": 32768,
        "stop_sequences_param_name":     "stop",
        "response_chunk_element":        "choices[0].delta.content",
        "response_nonchunk_element":     "choices[0].message.content",
        "special_request_schema": {},
        "image_support": {
            "max_image_size": 5242880,
            "supported_formats": ["jpeg", "png", "gif", "webp"],
            "max_images_per_request": 10
        }
    },
    {
        // =================
        // == GPT-6.2-Sol ==
        // =================
        "modelName":                     "GPT-6.2-Sol",
        "modelId":                       "us.openai.gpt-6.2-sol",
        "vision":                        true,
        "messages_api":                  true,
        "converse_api_only":             true,
        "temperature_unsupported":       true,
        "system_as_separate_field":      false,
        "display_role_names":            true,
        "max_tokens_param_name":         "max_tokens",
        "max_supported_response_tokens": 32768,
        "stop_sequences_param_name":     "stop",
        "response_chunk_element":        "choices[0].delta.content",
        "response_nonchunk_element":     "choices[0].message.content",
        "special_request_schema": {},
        "image_support": {
            "max_image_size": 5242880,
            "supported_formats": ["jpeg", "png", "gif", "webp"],
            "max_images_per_request": 10
        }
    },
    {
        // ==============
        // == Grok-4.6 ==
        // ==============
        "modelName":                     "Grok-4.6",
        "modelId":                       "us.xai.grok-4.6",
        "vision":                        true,
        "messages_api":                  true,
        "converse_api_only":             true,
        "temperature_unsupported":       true,
        "system_as_separate_field":      false,
        "display_role_names":            true,
        "max_tokens_param_name":         "max_tokens",
        "max_supported_response_tokens": 32768,
        "stop_sequences_param_name":     "stop",
        "response_chunk_element":        "choices[0].delta.content",
        "response_nonchunk_element":     "choices[0].message.content",
        "special_request_schema": {},
        "image_support": {
            "max_image_size": 5242880,
            "supported_formats": ["jpeg", "png", "gif", "webp"],
            "max_images_per_request": 10
        }
    },
    {
        // ==============
        // == Grok-4.7 ==
        // ==============
        "modelName":                     "Grok-4.7",
        "modelId":                       "us.xai.grok-4.7",
        "vision":                        true,
        "messages_api":                  true,
        "converse_api_only":             true,
        "temperature_unsupported":       true,
        "system_as_separate_field":      false,
        "display_role_names":            true,
        "max_tokens_param_name":         "max_tokens",
        "max_supported_response_tokens": 32768,
        "stop_sequences_param_name":     "stop",
        "response_chunk_element":        "choices[0].delta.content",
        "response_nonchunk_element":     "choices[0].message.content",
        "special_request_schema": {},
        "image_support": {
            "max_image_size": 5242880,
            "supported_formats": ["jpeg", "png", "gif", "webp"],
            "max_images_per_request": 10
        }
    },
    {
        // =============
        // == Kimi-K3 ==
        // =============
        "modelName":                     "Kimi-K3",
        "modelId":                       "us.moonshotai.kimi-k3",
        "vision":                        true,
        "messages_api":                  true,
        "converse_api_only":             true,
        "temperature_unsupported":       true,
        "system_as_separate_field":      false,
        "display_role_names":            true,
        "max_tokens_param_name":         "max_tokens",
        "max_supported_response_tokens": 32768,
        "stop_sequences_param_name":     "stop",
        "response_chunk_element":        "choices[0].delta.content",
        "response_nonchunk_element":     "choices[0].message.content",
        "special_request_schema": {},
        "image_support": {
            "max_image_size": 5242880,
            "supported_formats": ["jpeg", "png", "gif", "webp"],
            "max_images_per_request": 10
        }
    },
    {
        // ===============
        // == Kimi-K3.1 ==
        // ===============
        "modelName":                     "Kimi-K3.1",
        "modelId":                       "us.moonshotai.kimi-k3.1",
        "vision":                        true,
        "messages_api":                  true,
        "converse_api_only":             true,
        "temperature_unsupported":       true,
        "system_as_separate_field":      false,
        "display_role_names":            true,
        "max_tokens_param_name":         "max_tokens",
        "max_supported_response_tokens": 32768,
        "stop_sequences_param_name":     "stop",
        "response_chunk_element":        "choices[0].delta.content",
        "response_nonchunk_element":     "choices[0].message.content",
        "special_request_schema": {},
        "image_support": {
            "max_image_size": 5242880,
            "supported_formats": ["jpeg", "png", "gif", "webp"],
            "max_images_per_request": 10
        }
    },
    {
        // =============
        // == GLM-5.3 ==
        // =============
        "modelName":                     "GLM-5.3",
        "modelId":                       "us.zai.glm-5.3",
        "vision":                        false,
        "messages_api":                  true,
        "converse_api_only":             true,
        "system_as_separate_field":      false,
        "display_role_names":            true,
        "max_tokens_param_name":         "max_tokens",
        "max_supported_response_tokens": 131072,
        "stop_sequences_param_name":     "stop",
        "response_chunk_element":        "choices[0].delta.content",
        "response_nonchunk_element":     "choices[0].message.content",
        "special_request_schema": {}
    },
    {
        // =====================
        // == Devstral-2-123B ==
        // =====================
        "modelName":                     "Devstral-2-123B",
        "modelId":                       "mistral.devstral-2-123b",
        "vision":                        false,
        "messages_api":                  true,
        "converse_api_only":             true,
        "system_as_separate_field":      false,
        "display_role_names":            true,
        "max_tokens_param_name":         "max_tokens",
        "max_supported_response_tokens": 32768,
        "stop_sequences_param_name":     "stop",
        "response_chunk_element":        "choices[0].delta.content",
        "response_nonchunk_element":     "choices[0].message.content",
        "special_request_schema": {}
    },
    {
        // ============================
        // == GPT-OSS-Safeguard-120B ==
        // ============================
        "modelName":                     "GPT-OSS-Safeguard-120B",
        "modelId":                       "openai.gpt-oss-safeguard-120b",
        "vision":                        false,
        "messages_api":                  true,
        "converse_api_only":             true,
        "system_as_separate_field":      false,
        "display_role_names":            true,
        "max_tokens_param_name":         "max_tokens",
        "max_supported_response_tokens": 5000,
        "stop_sequences_param_name":     "stop",
        "response_chunk_element":        "choices[0].delta.content",
        "response_nonchunk_element":     "choices[0].message.content",
        "special_request_schema": {}
    },
    {
        // ===========================
        // == GPT-OSS-Safeguard-20B ==
        // ===========================
        "modelName":                     "GPT-OSS-Safeguard-20B",
        "modelId":                       "openai.gpt-oss-safeguard-20b",
        "vision":                        false,
        "messages_api":                  true,
        "converse_api_only":             true,
        "system_as_separate_field":      false,
        "display_role_names":            true,
        "max_tokens_param_name":         "max_tokens",
        "max_supported_response_tokens": 5000,
        "stop_sequences_param_name":     "stop",
        "response_chunk_element":        "choices[0].delta.content",
        "response_nonchunk_element":     "choices[0].message.content",
        "special_request_schema": {}
    },
];
