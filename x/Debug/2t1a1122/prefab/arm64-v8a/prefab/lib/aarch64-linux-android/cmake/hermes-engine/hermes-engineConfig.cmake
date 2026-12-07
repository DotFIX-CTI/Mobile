if(NOT TARGET hermes-engine::hermesvm)
add_library(hermes-engine::hermesvm SHARED IMPORTED)
set_target_properties(hermes-engine::hermesvm PROPERTIES
    IMPORTED_LOCATION "C:/Users/45255137804/.gradle/caches/9.4.1/transforms/44d1863acd98b469d5e26e8578bc73ff/transformed/hermes-android-260318099.0.5-debug/prefab/modules/hermesvm/libs/android.arm64-v8a/libhermesvm.so"
    INTERFACE_INCLUDE_DIRECTORIES "C:/Users/45255137804/.gradle/caches/9.4.1/transforms/44d1863acd98b469d5e26e8578bc73ff/transformed/hermes-android-260318099.0.5-debug/prefab/modules/hermesvm/include"
    INTERFACE_LINK_LIBRARIES ""
)
endif()

