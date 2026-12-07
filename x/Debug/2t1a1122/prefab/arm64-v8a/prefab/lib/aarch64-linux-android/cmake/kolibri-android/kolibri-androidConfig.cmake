if(NOT TARGET kolibri-android::kolibri)
add_library(kolibri-android::kolibri STATIC IMPORTED)
set_target_properties(kolibri-android::kolibri PROPERTIES
    IMPORTED_LOCATION "C:/Users/45255137804/.gradle/caches/9.4.1/transforms/010c754377a23e412a8c566a307864b6/transformed/kolibri-android-0.3.0/prefab/modules/kolibri/libs/android.arm64-v8a/libkolibri.a"
    INTERFACE_INCLUDE_DIRECTORIES "C:/Users/45255137804/.gradle/caches/9.4.1/transforms/010c754377a23e412a8c566a307864b6/transformed/kolibri-android-0.3.0/prefab/modules/kolibri/include"
    INTERFACE_LINK_LIBRARIES ""
)
endif()

