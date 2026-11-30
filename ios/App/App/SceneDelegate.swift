import UIKit
import Capacitor

class SceneDelegate: UIResponder, UIWindowSceneDelegate {
    var window: UIWindow?

    func scene(_ scene: UIScene, willConnectTo session: UISceneSession, options connectionOptions: UIScene.ConnectionOptions) {
        guard let windowScene = scene as? UIWindowScene else { return }

        window = UIWindow(windowScene: windowScene)
        window?.rootViewController = TytoBridgeViewController()
        window?.makeKeyAndVisible()

        SceneDelegateProxy.shared.scene(scene, willConnectTo: session, options: connectionOptions)
    }

    func scene(_ scene: UIScene, openURLContexts URLContexts: Set<UIOpenURLContext>) {
        SceneDelegateProxy.shared.scene(scene, openURLContexts: URLContexts)
    }

    func scene(_ scene: UIScene, continue userActivity: NSUserActivity) {
        SceneDelegateProxy.shared.scene(scene, continue: userActivity)
    }
}

/// The Capacitor web view, serving the Next.js static export with `StaticExportRouter`.
class TytoBridgeViewController: CAPBridgeViewController {
    override func router() -> Router {
        StaticExportRouter()
    }
}

/// Serves each page of the static export from its own folder, so a full load of
/// `/asthma/hub/` gets `asthma/hub/index.html`. Capacitor's default router sends every
/// path without a file extension to the root `index.html`, which is the Home page.
struct StaticExportRouter: Router {
    var basePath: String = ""

    func route(for path: String) -> String {
        guard URL(fileURLWithPath: path).pathExtension.isEmpty else {
            return basePath + path
        }
        let folder = path.hasSuffix("/") ? String(path.dropLast()) : path
        let pageIndex = basePath + folder + "/index.html"
        if FileManager.default.fileExists(atPath: pageIndex) {
            return pageIndex
        }
        return basePath + "/index.html"
    }
}
