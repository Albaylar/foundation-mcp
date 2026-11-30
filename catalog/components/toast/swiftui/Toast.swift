import SwiftUI

/// Foundation Toast. A short message above the content. The caller decides when it shows and hides, and announces it.
/// One line: `FToast("This is no longer available")`
/// With a leading view and a detail line (1.1): `FToast("You're Pro", detail: "Your results come without the mark.") { logoTile }`
/// The leading view is the caller's (a logo tile or an icon in a circle) and sizes itself; it is hidden from VoiceOver.
public struct FToast<Leading: View>: View {
    private let message: String
    private let detail: String?
    private let leading: Leading

    public init(_ message: String, detail: String? = nil, @ViewBuilder leading: () -> Leading) {
        self.message = message
        self.detail = detail
        self.leading = leading()
    }

    private var isPlain: Bool { Leading.self == EmptyView.self && detail == nil }

    public var body: some View {
        content
            .background(FoundationTokens.Color.surface2, in: RoundedRectangle(cornerRadius: FoundationTokens.Radius.pill))
            .overlay {
                RoundedRectangle(cornerRadius: FoundationTokens.Radius.pill).strokeBorder(FoundationTokens.Color.line)
            }
            .accessibilityElement(children: .combine)
            .accessibilityAddTraits(.isStaticText)
    }

    @ViewBuilder
    private var content: some View {
        if isPlain {
            Text(message)
                .font(FoundationTokens.Typography.body)
                .foregroundStyle(FoundationTokens.Color.text1)
                .multilineTextAlignment(.center)
                .padding(.vertical, FoundationTokens.Space.s2)
                .padding(.horizontal, FoundationTokens.Space.s4)
        } else {
            HStack(spacing: FoundationTokens.Space.s3) {
                leading
                    .accessibilityHidden(true)
                VStack(alignment: .leading, spacing: 0) {
                    Text(message)
                        .font(FoundationTokens.Typography.label)
                        .foregroundStyle(FoundationTokens.Color.text1)
                    if let detail {
                        Text(detail)
                            .font(FoundationTokens.Typography.caption)
                            .foregroundStyle(FoundationTokens.Color.text2)
                    }
                }
                .multilineTextAlignment(.leading)
                .fixedSize(horizontal: false, vertical: true)
            }
            .padding(.vertical, FoundationTokens.Space.s2)
            .padding(.leading, Leading.self == EmptyView.self ? FoundationTokens.Space.s4 : FoundationTokens.Space.s2)
            .padding(.trailing, FoundationTokens.Space.s4)
        }
    }
}

extension FToast where Leading == EmptyView {
    public init(_ message: String, detail: String? = nil) {
        self.init(message, detail: detail) { EmptyView() }
    }
}

#Preview {
    VStack(spacing: FoundationTokens.Space.s4) {
        FToast("This is no longer available")
        FToast("Purchases restored", detail: "You're Pro again.") {
            Image(systemName: "arrow.clockwise")
                .foregroundStyle(FoundationTokens.Color.brandStrong)
                .frame(width: FoundationTokens.Space.s6 + FoundationTokens.Space.s1, height: FoundationTokens.Space.s6 + FoundationTokens.Space.s1)
                .background(FoundationTokens.Color.brand.opacity(0.14), in: Circle())
        }
    }
    .padding(FoundationTokens.Space.s4)
}
