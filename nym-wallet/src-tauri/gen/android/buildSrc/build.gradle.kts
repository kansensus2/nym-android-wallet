// Same setup as the `kotlin-dsl` plugin from the Tauri template, using only artifacts from Maven
// Central so that the build does not depend on the Gradle plugin portal.
buildscript {
    repositories {
        mavenCentral()
    }
    dependencies {
        classpath("org.jetbrains.kotlin:kotlin-gradle-plugin:1.9.25")
        classpath("org.jetbrains.kotlin:kotlin-sam-with-receiver:1.9.25")
    }
}

plugins {
    `java-gradle-plugin`
}

apply(plugin = "org.jetbrains.kotlin.jvm")
apply(plugin = "kotlin-sam-with-receiver")

configure<org.jetbrains.kotlin.samWithReceiver.gradle.SamWithReceiverExtension> {
    annotation("org.gradle.api.HasImplicitReceiver")
}

gradlePlugin {
    plugins {
        create("pluginsForCoolKids") {
            id = "rust"
            implementationClass = "RustPlugin"
        }
    }
}

repositories {
    google()
    mavenCentral()
}

dependencies {
    compileOnly(gradleApi())
    implementation(gradleKotlinDsl())
    implementation("com.android.tools.build:gradle:8.11.0")
}
