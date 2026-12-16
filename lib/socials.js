const profileLinks = [
  { label: 'Instagram', key: 'instagram', url: 'https://www.instagram.com/alex.ligal' },
  { label: 'LinkedIn', key: 'linkedin', url: 'https://www.linkedin.com/in/alex-ligal-2143aa257/' },
]

export function getPublicSocialLinks(socials = []) {
  const visibleSocials = socials.filter((social) => social?.label?.trim().toLowerCase() !== 'behance')
  const publicProfiles = profileLinks.map((profile) => {
    const existing = visibleSocials.find((social) => social?.label?.trim().toLowerCase() === profile.key)
    return { ...existing, label: profile.label, url: profile.url }
  })
  const otherSocials = visibleSocials.filter(
    (social) => !profileLinks.some((profile) => social?.label?.trim().toLowerCase() === profile.key),
  )

  return [...publicProfiles, ...otherSocials]
}
