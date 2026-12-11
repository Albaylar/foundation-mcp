import SwiftUI

/// Foundation Pill. Plain information in a capsule: a status note or a fact on a surface, or a label with a colored dot on media.
/// The media variant always sits on a dark ground, so its tint needs 4.5:1 against that ground only.
/// The surface variant takes a `Text` (for a bold count, say) and an optional `danger` tint for what is about to be lost:
/// a ground of `color.danger` at 14 % in dark and 8 % in light, a hairline in `color.line`, the symbol in `color.danger`.
/// Usage: `FPill("You're offline", systemImage: "wifi.slash")`, `FPill("Trend", tint: accent)`,
/// `FPill(Text("12").bold() + Text(" results"), systemImage: "photo", surfaceTint: .danger)`
public struct FPill: View {
    /// The tint of the surface variant. `danger` marks what a destructive action takes away.
    public enum SurfaceTint: Sendable {
        case danger
    }

    private let content: Text
    private let systemImage: String?
    private let tint: Color?
    private let surfaceTint: SurfaceTint?

    @Environment(\.colorScheme) private var colorScheme

    public init(_ text: String, systemImage: String? = nil) {
        self.content = Text(verbatim: text)
        self.systemImage = systemImage
        self.tint = nil
        self.surfaceTint = nil
    }

    public init(_ content: Text, systemImage: String? = nil, surfaceTint: SurfaceTint? = nil) {
        self.content = content
        self.systemImage = systemImage
        self.tint = nil
        self.surfaceTint = surfaceTint
    }

    public init(_ text: String, tint: Color) {
        self.content = Text(verbatim: text)
        self.systemImage = nil
        self.tint = tint
        self.surfaceTint = nil
    }

    public var body: some View {
        HStack(spacing: FoundationTokens.Space.s1) {
            if let systemImage {
                Image(systemName: systemImage)
                    .foregroundStyle(surfaceTint == .danger ? FoundationTokens.Color.danger : (tint ?? FoundationTokens.Color.text1))
                    .accessibilityHidden(true)
            }
            if let tint {
                Circle().fill(tint)
                    .frame(width: FoundationTokens.Space.s2, height: FoundationTokens.Space.s2)
                    .accessibilityHidden(true)
            }
            content
        }
        .font(FoundationTokens.Typography.caption)
        .foregroundStyle(tint ?? FoundationTokens.Color.text1)
        .padding(.vertical, FoundationTokens.Space.s1)
        .padding(.horizontal, FoundationTokens.Space.s3)
        .background(ground, in: RoundedRectangle(cornerRadius: FoundationTokens.Radius.pill))
        .overlay {
            if surfaceTint == .danger {
                RoundedRectangle(cornerRadius: FoundationTokens.Radius.pill)
                    .strokeBorder(FoundationTokens.Color.line, lineWidth: 1)
            }
        }
    }

    private var ground: Color {
        if tint != nil { return FoundationTokens.Color.mediaGround.opacity(0.8) }
        if surfaceTint == .danger { return FoundationTokens.Color.danger.opacity(colorScheme == .dark ? 0.14 : 0.08) }
        return FoundationTokens.Color.surface2
    }
}

#Preview {
    VStack(spacing: FoundationTokens.Space.s2) {
        FPill("You're offline", systemImage: "wifi.slash")
        FPill("Trend", tint: FoundationTokens.Color.brand)
        FPill(Text("12").bold() + Text(" results"), systemImage: "photo", surfaceTint: .danger)
    }
    .padding(FoundationTokens.Space.s4)
}
