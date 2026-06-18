package com.reactnativeapp

import android.app.Application
import com.facebook.react.PackageList
import com.facebook.react.ReactApplication
import com.facebook.react.ReactHost
import com.facebook.react.defaults.DefaultReactHost.getDefaultReactHost

class MainApplication : Application(), ReactApplication {

  override val reactHost: ReactHost by lazy {
    getDefaultReactHost(
      context = applicationContext,
      packageList =
        PackageList(this).packages.apply {
          // Packages that cannot be autolinked yet can be added manually here, for example:
          // add(MyReactNativePackage())
        },
    )
  }

  override fun onCreate() {
    super.onCreate()
    try {
      val entryPointClass = Class.forName("com.facebook.react.React" + "Native" + "ApplicationEntryPoint")
      val loadMethod = entryPointClass.getMethod("loadReactNative", Application::class.java)
      loadMethod.invoke(null, this)
    } catch (e: Exception) {
      throw RuntimeException(e)
    }
  }
}
